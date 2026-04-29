/* ═══════════════════════════════════════════════════════════
   PLAYER JS — Premium Audio Player (sem dependências)
═══════════════════════════════════════════════════════════ */

function CafePlayer(opts) {
  var container  = typeof opts.container === 'string'
    ? document.getElementById(opts.container)
    : opts.container;

  var url       = opts.url || '';
  var startPos  = opts.startPos || 0;
  var onEnd     = opts.onEnd || function(){};
  var onSave    = opts.onSave || function(){};
  var dayId     = opts.dayId || 0;

  var audio;
  var saveIntervalId = null;
  var lastSavedSecond = -1;

  // ── Sem URL: mostra placeholder ───────────────────────
  if (!url) {
    container.innerHTML = [
      '<div class="audio-placeholder">',
        '<div class="audio-placeholder-icon">🎧</div>',
        '<span class="lbl" style="margin-bottom:8px;">ÁUDIO DO DIA</span>',
        '<p>O áudio deste dia ainda não foi adicionado.<br>',
        'Hospede o arquivo e configure a URL em <strong>assets/js/content.js</strong>.</p>',
      '</div>',
    ].join('');
    return;
  }

  // ── Renderiza player ──────────────────────────────────
  var bars = [];
  for (var i = 0; i < 44; i++) {
    var h = 8 + Math.random() * 30;
    bars.push('<span class="wave-bar" style="height:' + h + 'px; --h:' + (0.3 + Math.random() * 1.2) + '; animation-delay:' + (Math.random() * 1.2) + 's"></span>');
  }

  container.innerHTML = [
    '<div class="player-wrap">',

      // loading
      '<div class="player-loading" id="pl-loading">',
        '<span class="spin"></span>',
        '<span>CARREGANDO</span>',
      '</div>',

      // error
      '<div class="player-error" id="pl-error" style="display:none">',
        '⚠ Áudio indisponível no momento. Verifique a conexão.',
      '</div>',

      // audio element
      '<audio id="pl-audio" preload="metadata"></audio>',

      // controls (hidden until loaded)
      '<div id="pl-controls" style="display:none">',

        // wave
        '<div class="wave" id="pl-wave">' + bars.join('') + '</div>',

        // progress
        '<div class="player-prog-row">',
          '<span class="player-time" id="pl-cur">0:00</span>',
          '<div class="player-track" id="pl-track">',
            '<div class="player-fill" id="pl-fill"></div>',
            '<div class="player-thumb" id="pl-thumb"></div>',
          '</div>',
          '<span class="player-time" id="pl-dur">—:——</span>',
        '</div>',

        // buttons
        '<div class="player-controls">',

          // back 15
          '<button class="ctrl-btn ctrl-skip" id="pl-back" title="Voltar 15s">',
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">',
              '<path d="M2.5 2v6h6M2.66 15.57a10 10 0 1 0 .57-8.38"/>',
              '<text x="9.5" y="15.5" font-size="5.5" fill="currentColor" stroke="none" font-family="Cinzel">15</text>',
            '</svg>',
          '</button>',

          // play/pause
          '<button class="ctrl-btn ctrl-play" id="pl-play">',
            '<svg class="ic-play" viewBox="0 0 24 24"><polygon points="6,3 20,12 6,21"/></svg>',
            '<svg class="ic-pause" viewBox="0 0 24 24" style="display:none">',
              '<rect x="5" y="3" width="4" height="18" rx="1"/>',
              '<rect x="15" y="3" width="4" height="18" rx="1"/>',
            '</svg>',
          '</button>',

          // fwd 15
          '<button class="ctrl-btn ctrl-skip" id="pl-fwd" title="Avançar 15s">',
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">',
              '<path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38"/>',
              '<text x="9.5" y="15.5" font-size="5.5" fill="currentColor" stroke="none" font-family="Cinzel">15</text>',
            '</svg>',
          '</button>',

        '</div>',

        // speed
        '<div class="player-speed">',
          '<span class="player-speed-lbl">VELOCIDADE</span>',
          '<button class="spd-btn" data-spd="0.75">0.75×</button>',
          '<button class="spd-btn active" data-spd="1">1×</button>',
          '<button class="spd-btn" data-spd="1.25">1.25×</button>',
          '<button class="spd-btn" data-spd="1.5">1.5×</button>',
        '</div>',

      '</div>',

    '</div>',
  ].join('');

  // ── Referências ───────────────────────────────────────
  audio     = document.getElementById('pl-audio');
  var loading  = document.getElementById('pl-loading');
  var error    = document.getElementById('pl-error');
  var controls = document.getElementById('pl-controls');
  var btnPlay  = document.getElementById('pl-play');
  var btnBack  = document.getElementById('pl-back');
  var btnFwd   = document.getElementById('pl-fwd');
  var fill     = document.getElementById('pl-fill');
  var thumb    = document.getElementById('pl-thumb');
  var track    = document.getElementById('pl-track');
  var cur      = document.getElementById('pl-cur');
  var dur      = document.getElementById('pl-dur');
  var wave     = document.getElementById('pl-wave');

  audio.src = url;

  // ── Metadados carregados ──────────────────────────────
  audio.addEventListener('loadedmetadata', function() {
    loading.style.display = 'none';
    controls.style.display = 'block';
    dur.textContent = fmtTime(audio.duration);
    if (startPos > 2 && startPos < audio.duration - 3) {
      audio.currentTime = startPos;
    }
  });

  audio.addEventListener('error', function() {
    loading.style.display = 'none';
    error.style.display   = 'flex';
  });

  // ── Play / Pause ──────────────────────────────────────
  function togglePlay() {
    if (audio.paused) {
      audio.play().catch(function(e){ console.warn('play error:', e); });
    } else {
      audio.pause();
    }
  }

  btnPlay.addEventListener('click', togglePlay);

  document.addEventListener('keydown', function(e) {
    if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      togglePlay();
    }
  });

  function persistPosition(force) {
    if (!dayId || !audio || !isFinite(audio.currentTime)) return;
    var currentSecond = Math.floor(audio.currentTime || 0);
    if (!force && currentSecond === lastSavedSecond) return;
    lastSavedSecond = currentSecond;
    onSave(audio.currentTime);
  }

  audio.addEventListener('play', function() {
    btnPlay.classList.add('playing');
    btnPlay.querySelector('.ic-play').style.display  = 'none';
    btnPlay.querySelector('.ic-pause').style.display = 'block';
    wave.classList.add('playing');
    clearInterval(saveIntervalId);
    saveIntervalId = setInterval(function() {
      persistPosition(false);
    }, opts.saveInterval || 8000);
  });

  audio.addEventListener('pause', function() {
    btnPlay.classList.remove('playing');
    btnPlay.querySelector('.ic-play').style.display  = 'block';
    btnPlay.querySelector('.ic-pause').style.display = 'none';
    wave.classList.remove('playing');
    clearInterval(saveIntervalId);
    saveIntervalId = null;
    persistPosition(true);
  });

  // ── Skip ──────────────────────────────────────────────
  btnBack.addEventListener('click', function() {
    audio.currentTime = Math.max(0, audio.currentTime - 15);
  });
  btnFwd.addEventListener('click', function() {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 15);
  });

  // ── Progresso ─────────────────────────────────────────
  audio.addEventListener('timeupdate', function() {
    if (!audio.duration) return;
    var pct = (audio.currentTime / audio.duration) * 100;
    fill.style.width  = pct + '%';
    thumb.style.left  = pct + '%';
    cur.textContent   = fmtTime(audio.currentTime);
  });

  // ── Click e drag na trilha ────────────────────────────
  track.addEventListener('click', function(e) {
    var r = track.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  });

  var dragging = false;
  thumb.addEventListener('mousedown', function() { dragging = true; });
  thumb.addEventListener('touchstart', function() { dragging = true; }, { passive: true });

  document.addEventListener('mousemove', function(e) {
    if (!dragging) return;
    var r = track.getBoundingClientRect();
    var pct = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    audio.currentTime = pct * audio.duration;
  });
  document.addEventListener('touchmove', function(e) {
    if (!dragging) return;
    var t = e.touches[0];
    var r = track.getBoundingClientRect();
    var pct = Math.min(1, Math.max(0, (t.clientX - r.left) / r.width));
    audio.currentTime = pct * audio.duration;
  }, { passive: true });
  document.addEventListener('mouseup', function()  { dragging = false; });
  document.addEventListener('touchend', function() { dragging = false; });

  // ── Velocidade ────────────────────────────────────────
  var spdBtns = container.querySelectorAll('.spd-btn');
  spdBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      audio.playbackRate = parseFloat(this.dataset.spd);
      spdBtns.forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  // ── Fim do áudio ──────────────────────────────────────
  audio.addEventListener('ended', function() {
    wave.classList.remove('playing');
    clearInterval(saveIntervalId);
    saveIntervalId = null;
    persistPosition(true);
    onEnd();
  });

  window.addEventListener('pagehide', function() {
    persistPosition(true);
  });

  // ── Destruir ──────────────────────────────────────────
  this.destroy = function() {
    if (audio) { audio.pause(); audio.src = ''; }
    clearInterval(saveIntervalId);
  };

  // ── Auxiliar ──────────────────────────────────────────
  function fmtTime(s) {
    if (!s || isNaN(s)) return '0:00';
    var m = Math.floor(s / 60);
    var sec = Math.floor(s % 60);
    return m + ':' + (sec < 10 ? '0' : '') + sec;
  }
}
