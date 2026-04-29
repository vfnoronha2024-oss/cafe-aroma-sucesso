/* ═══════════════════════════════════════════════════════════
   Café com Aroma de Sucesso — Kiwify Webhook
   Netlify Function: /netlify/functions/kiwify-webhook.js

   Variáveis de ambiente necessárias (Netlify → Site settings → Environment variables):
     SUPABASE_URL              → ex: https://wzgtjyqhysbnehtlfkvv.supabase.co
     SUPABASE_SERVICE_ROLE_KEY → service_role key (nunca expor no frontend)
     KIWIFY_WEBHOOK_TOKEN      → token configurado na Kiwify (opcional, recomendado)
═══════════════════════════════════════════════════════════ */

'use strict';

/* ── Utilitários ─────────────────────────────────────────── */

function gerarSenhaAleatoria() {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$';
  var senha = '';
  for (var i = 0; i < 16; i++) {
    senha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return senha;
}

function log(nivel, msg, dados) {
  var entrada = {
    ts: new Date().toISOString(),
    nivel: nivel,
    msg: msg,
  };
  if (dados !== undefined) entrada.dados = dados;
  console.log(JSON.stringify(entrada));
}

function resposta(statusCode, body) {
  return {
    statusCode: statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

/* ── Extrai dados do cliente do payload da Kiwify ────────── */
function extrairCliente(payload) {
  /*
    A Kiwify envia diferentes formatos dependendo do evento.
    Mapeamos os campos mais comuns, com fallbacks.
  */

  var pedido = payload.order || payload;

  var email =
    (pedido.Customer && pedido.Customer.email) ||
    (pedido.customer && pedido.customer.email) ||
    (pedido.buyer && pedido.buyer.email) ||
    pedido.email ||
    null;

  var nome =
    (pedido.Customer && (pedido.Customer.full_name || pedido.Customer.name)) ||
    (pedido.customer && (pedido.customer.full_name || pedido.customer.name)) ||
    (pedido.buyer && (pedido.buyer.full_name || pedido.buyer.name)) ||
    pedido.full_name ||
    pedido.name ||
    '';

  return { email: email, nome: nome };
}

/* ── Verifica se é evento de compra aprovada ─────────────── */
function isCompraAprovada(payload) {
  var status =
    (payload.order_status) ||
    (payload.order && payload.order.order_status) ||
    (payload.status) ||
    '';

  var evento =
    payload.event ||
    payload.type ||
    '';

  /* Kiwify usa order_status = "paid" e event = "order_paid" */
  var statusAprovado = ['paid', 'approved', 'complete', 'completed'].indexOf(status.toLowerCase()) !== -1;
  var eventoAprovado = ['order_paid', 'purchase_approved', 'payment_approved', 'sale_approved']
    .indexOf(evento.toLowerCase()) !== -1;

  /*
    Aceita se o status for aprovado OU se o evento indicar aprovação.
    Se nenhum dos dois campos existir, rejeita por segurança.
  */
  if (!status && !evento) return false;
  if (status && !statusAprovado) return false;

  return statusAprovado || eventoAprovado;
}

/* ── Cria usuário no Supabase via Admin API ──────────────── */
async function criarUsuarioSupabase(email, nome, supabaseUrl, serviceRoleKey) {
  var endpoint = supabaseUrl.replace(/\/$/, '') + '/auth/v1/admin/users';

  var body = JSON.stringify({
    email: email,
    password: gerarSenhaAleatoria(),
    email_confirm: true,
    user_metadata: {
      full_name: nome,
      origem: 'kiwify',
      criado_em: new Date().toISOString(),
    },
  });

  var response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': serviceRoleKey,
      'Authorization': 'Bearer ' + serviceRoleKey,
    },
    body: body,
  });

  var data = await response.json();

  /* Supabase retorna 422 quando o email já existe */
  if (response.status === 422) {
    var msg = (data.message || data.msg || '').toLowerCase();
    if (msg.indexOf('already') !== -1 || msg.indexOf('registered') !== -1 || msg.indexOf('exist') !== -1) {
      return { jaExiste: true, data: data };
    }
  }

  if (!response.ok) {
    var erro = new Error(data.message || data.msg || 'Erro ao criar usuário no Supabase');
    erro.status = response.status;
    erro.detalhes = data;
    throw erro;
  }

  return { jaExiste: false, data: data };
}

/* ── Handler principal ───────────────────────────────────── */
exports.handler = async function(event) {

  /* Aceita apenas POST */
  if (event.httpMethod !== 'POST') {
    return resposta(405, { erro: 'Método não permitido.' });
  }

  /* ── Variáveis de ambiente ─────────────────────────────── */
  var supabaseUrl      = process.env.SUPABASE_URL;
  var serviceRoleKey   = process.env.SUPABASE_SERVICE_ROLE_KEY;
  var webhookToken     = process.env.KIWIFY_WEBHOOK_TOKEN || '';

  if (!supabaseUrl || !serviceRoleKey) {
    log('erro', 'Variáveis de ambiente SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY ausentes.');
    return resposta(500, { erro: 'Configuração incompleta no servidor.' });
  }

  /* ── Verificação de token (recomendado) ────────────────── */
  if (webhookToken) {
    var tokenRecebido =
      event.headers['x-kiwify-token'] ||
      event.headers['X-Kiwify-Token'] ||
      event.queryStringParameters && event.queryStringParameters.token ||
      '';

    if (tokenRecebido !== webhookToken) {
      log('aviso', 'Token do webhook inválido ou ausente.');
      return resposta(401, { erro: 'Token inválido.' });
    }
  }

  /* ── Parse do body ─────────────────────────────────────── */
  var payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (e) {
    log('aviso', 'Body inválido (não é JSON).', { body: event.body });
    return resposta(400, { erro: 'Body inválido.' });
  }

  log('info', 'Webhook recebido.', {
    evento: payload.event || payload.type || null,
    status: payload.order_status || (payload.order && payload.order.order_status) || null,
  });

  /* ── Filtra apenas compras aprovadas ───────────────────── */
  if (!isCompraAprovada(payload)) {
    log('info', 'Evento ignorado (não é compra aprovada).');
    /* Retorna 200 para que a Kiwify não tente reenviar */
    return resposta(200, { ignorado: true, motivo: 'Evento não é compra aprovada.' });
  }

  /* ── Extrai dados do cliente ───────────────────────────── */
  var cliente = extrairCliente(payload);

  if (!cliente.email) {
    log('erro', 'Email do cliente não encontrado no payload.', { payload: payload });
    return resposta(422, { erro: 'Email do cliente não encontrado no payload.' });
  }

  var emailNormalizado = cliente.email.trim().toLowerCase();

  log('info', 'Processando compra aprovada.', { email: emailNormalizado, nome: cliente.nome });

  /* ── Cria usuário no Supabase ──────────────────────────── */
  try {
    var resultado = await criarUsuarioSupabase(emailNormalizado, cliente.nome, supabaseUrl, serviceRoleKey);

    if (resultado.jaExiste) {
      log('info', 'Usuário já existe no Supabase. Nenhuma ação necessária.', { email: emailNormalizado });
      return resposta(200, {
        ok: true,
        acao: 'usuario_ja_existe',
        email: emailNormalizado,
      });
    }

    log('info', 'Usuário criado com sucesso no Supabase.', { email: emailNormalizado });
    return resposta(200, {
      ok: true,
      acao: 'usuario_criado',
      email: emailNormalizado,
    });

  } catch (e) {
    log('erro', 'Falha ao criar usuário no Supabase.', {
      email: emailNormalizado,
      status: e.status,
      mensagem: e.message,
      detalhes: e.detalhes,
    });
    return resposta(500, { erro: 'Falha ao criar usuário no Supabase.', mensagem: e.message });
  }
};
