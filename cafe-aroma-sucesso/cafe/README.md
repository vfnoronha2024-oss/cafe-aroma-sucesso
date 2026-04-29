# Café com Aroma de Sucesso — 21 Dias de Ativação

Sistema premium com autenticação real via Supabase, progresso persistido por usuário e deploy estático pronto para Netlify.

---

## Estrutura de arquivos

```
/
├── index.html          → Entrada, redireciona para login.html
├── login.html          → Login real com Supabase Auth
├── nova-senha.html     → Redefinição de senha
├── dashboard.html      → Área de membros protegida
├── day.html            → Conteúdo de cada dia com player
├── complete.html       → Encerramento da jornada
├── netlify.toml        → Configuração do Netlify (headers, cache)
├── _redirects          → Redirecionamentos Netlify
└── assets/
    ├── css/
    │   ├── main.css    → Design system completo
    │   └── player.css  → Estilos do player premium
    └── js/
        ├── supabase.js → Configuração do client Supabase
        ├── content.js  → 21 dias de conteúdo + progresso
        └── player.js   → Player de áudio premium
```

---

## 1. Configurar o Supabase

Abra `assets/js/supabase.js` e preencha:

```js
var SUPABASE_URL     = 'https://SEU-PROJETO.supabase.co';
var SUPABASE_ANON_KEY = 'SUA_ANON_KEY';
```

No painel do Supabase: **Project Settings → API → Project URL + anon public key**

---

## 2. Criar a tabela `progress`

Cole este SQL no **SQL Editor** do Supabase:

```sql
create extension if not exists "pgcrypto";

create table if not exists public.progress (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) on delete cascade,
  day            int  not null check (day between 1 and 21),
  completed      boolean not null default false,
  audio_position double precision not null default 0,
  updated_at     timestamptz not null default now()
);

create unique index if not exists progress_user_day_idx
  on public.progress (user_id, day);

alter table public.progress enable row level security;

create policy "Users can read own progress"
  on public.progress for select to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on public.progress for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.progress for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

---

## 3. Configurar recuperação de senha

No Supabase: **Authentication → URL Configuration**

- **Site URL:** `https://SEU-DOMINIO.netlify.app`
- **Redirect URLs (adicione):**
  - `https://SEU-DOMINIO.netlify.app/nova-senha.html`
  - `http://127.0.0.1:5500/nova-senha.html` (para testes locais)
  - `http://localhost:5500/nova-senha.html`

---

## 4. Testar localmente

**Opção A — VS Code Live Server (recomendado):**
1. Instale a extensão Live Server no VS Code
2. Clique com botão direito em `login.html` → Open with Live Server
3. O servidor abre em `http://127.0.0.1:5500`

**Opção B — Python:**
```bash
cd pasta-do-projeto
python3 -m http.server 5500
# Acesse: http://localhost:5500
```

**Opção C — Node.js:**
```bash
npx serve .
```

> ⚠️ **Importante:** Abrir HTML diretamente como arquivo (`file://`) não funciona com Supabase Auth por restrições de CORS. Use sempre um servidor local.

---

## 5. Criar usuário de teste

No Supabase: **Authentication → Users → Add user**
- Preencha email e senha
- Acesse `login.html` e entre com esse usuário

---

## 6. Validar funcionamento

Checklist pós-login:

- [ ] Dashboard mostra progresso (0/21)
- [ ] Dia 1 aparece desbloqueado
- [ ] Player carrega o áudio do dia 1
- [ ] Play/pause funcionando
- [ ] Barra de progresso avança com o áudio
- [ ] Botão "Marcar como concluído" funciona
- [ ] Após concluir o Dia 1, o Dia 2 desbloqueia
- [ ] Ao recarregar o dia, o áudio retoma de onde parou
- [ ] Logout funciona

---

## 7. Deploy no Netlify

### Via interface (mais simples):
1. Acesse [netlify.com](https://netlify.com) e crie conta
2. Clique em **Add new site → Deploy manually**
3. Arraste a pasta do projeto para a área indicada
4. Aguarde o deploy (< 1 minuto)
5. Copie a URL gerada (ex: `https://cafe-aroma.netlify.app`)

### Via Netlify CLI:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir .
```

### Após o deploy, atualize no Supabase:
- **Site URL:** sua URL do Netlify
- **Redirect URLs:** adicione `https://SUA-URL.netlify.app/nova-senha.html`

---

## 8. Fluxo completo do usuário

```
Compra → Admin cria usuário no Supabase → Usuário recebe email
→ login.html → dashboard.html → day.html (áudio + conteúdo)
→ Concluir dia → próximo dia desbloqueado → ...
→ Dia 21 concluído → complete.html
```

---

## 9. Integração futura com Kiwify

Quando quiser automatizar a criação de usuário após compra:

1. Configure um Webhook na Kiwify (evento: compra aprovada)
2. O webhook chama uma Edge Function do Supabase:
   ```js
   // Supabase Edge Function: create-user
   const { data } = await supabase.auth.admin.createUser({
     email: payload.customer.email,
     password: gerarSenhaAleatoria(),
     email_confirm: true,
   });
   // Enviar email com credenciais para o cliente
   ```
3. O cliente recebe email com link para definir senha (`nova-senha.html`)

---

## 10. O que está finalizado

| Funcionalidade | Status |
|---|---|
| Login com Supabase Auth | ✅ |
| Proteção de páginas (dashboard, day, complete) | ✅ |
| Redefinição de senha | ✅ |
| 21 dias de conteúdo completo | ✅ |
| Player premium com play/pause/seek | ✅ |
| Velocidade ajustável (0.75× a 1.5×) | ✅ |
| Salvamento de posição do áudio | ✅ |
| Retomada automática do áudio | ✅ |
| Progresso por usuário (Supabase) | ✅ |
| Desbloqueio sequencial dos dias | ✅ |
| Dashboard com stats e progresso | ✅ |
| Página de encerramento (complete.html) | ✅ |
| Headers de segurança (netlify.toml) | ✅ |
| Responsivo para mobile | ✅ |
| Deploy estático (Netlify) | ✅ |
