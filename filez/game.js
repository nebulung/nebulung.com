(function() {
  // ============================================================
  // STORAGE & UTILITIES
  // ============================================================
  var ENDINGS_KEY = 'crashOverrideEndings';
  var endingsFound = [];
  try {
    var stored = localStorage.getItem(ENDINGS_KEY);
    if (stored) endingsFound = JSON.parse(stored);
  } catch(e) { /* ignore */ }

  function recordEnding(sceneId) {
    if (!endingsFound.includes(sceneId)) {
      endingsFound.push(sceneId);
      localStorage.setItem(ENDINGS_KEY, JSON.stringify(endingsFound));
    }
    updateStatsPanel();
  }

  // Mom suspicion threshold
  function addMomSuspicion(amount) {
    flags.momSuspicion = (flags.momSuspicion || 0) + amount;
    if (flags.momSuspicion >= 3) {
      renderScene('grounded');
      return true;
    }
    updateStatsPanel();
    return false;
  }

  // Handle reputation analysis
  function analyzeHandle(handle) {
    var lower = handle.toLowerCase();
    if (/l33t|h4x|1337/.test(lower)) return 'leetspeak';
    if (BLOCKED_HANDLES.some(function(b) { return lower === b; })) return 'movie';
    if (handle.length <= 4 && /^[a-z]+$/.test(handle)) return 'oldschool';
    if (/^[a-zA-Z][a-zA-Z0-9_\-]{2,}$/.test(handle) && !/[0-9]/.test(handle)) return 'cryptic';
    return 'normal';
  }

  function getHandleComment(style) {
    switch(style) {
      case 'leetspeak': return '<span class="dim"><GL1TCH></span> leetspeak? how original.';
      case 'movie': return '<span class="dim"><COLD_BOOT></span> ripping a movie handle? bold move.';
      case 'oldschool': return '<span class="dim"><COLD_BOOT></span> old school. i like it.';
      case 'cryptic': return '<span class="dim"><RAZOR></span> cryptic. fits the scene.';
      default: return '';
    }
  }

  // IRC line formatter
  function formatIRCLine(line) {
    var match = line.match(/<span\s+class=["'][^"']*["']><([^>]+)><\/span>\s*(.*)$/i);
    if (!match) return line;
    var handle = match[1];
    var message = match[2];
    var handleUpper = handle.toUpperCase();
    return '<div class="irc-line">' +
           '<span class="irc-nick" data-handle="' + handleUpper + '">' + handle + '</span>' +
           '<span class="irc-message">' + message + '</span>' +
           '</div>';
  }

  // ============================================================
  // SECURITY & HANDLE VALIDATION
  // ============================================================
  var HANDLE_RE = /^[a-zA-Z0-9_\-]{3,20}$/;
  var BLOCKED_HANDLES = ['zerocool','crashoverride','acidburn','phantomphreak','cerealkiller','lordnikon','plague','eugene'];

function validateHandle(raw) {
    var lower = raw.toLowerCase();
    if (!HANDLE_RE.test(raw)) return { ok: false, msg: 'Letters, numbers, underscore, dash. 3-20 chars.' };
    if (lower === 'plague' || lower === 'eugene') return { ok: false, msg: 'COLD_BOOT: "Don\'t. Some names are cursed."' };
    if (BLOCKED_HANDLES.indexOf(lower) !== -1) return { ok: false, msg: 'That handle\'s taken by someone in New York. Try another.' };
    if (/^l33t|h4x|1337/i.test(raw)) return { ok: false, msg: 'GL1TCH says: "1993 called. It wants its handle back."' };
    return { ok: true };
  }

  // ============================================================
  // GAME STATE
  // ============================================================
  var flags = {
    has_phrack: false,
    handle: '',
    coldboot_warned: false,
    momSuspicion: 0,
    handleStyle: 'normal'
  };

  // ============================================================
  // XM PLAYER
  // ============================================================
  var tracks = [
    { file: '/filez/hacker.xm',   name: 'hacker.xm',   url: 'https://modarchive.org/index.php?request=view_by_moduleid&query=135530' },
    { file: '/filez/external.xm', name: 'external.xm', url: 'https://modarchive.org/index.php?request=view_by_moduleid&query=66187' },
    { file: '/filez/lug00ber_-_hacked.xm', name: 'Hacked', url: 'https://modarchive.org/index.php?request=view_by_moduleid&query=159502' }
  ];

  var currentTrack = 0;
  var xmPlaying = false;
  var xmLoaded = false;
  var tickInterval = null;
  var timeEl = document.getElementById('coTime');
  var playBtn = document.getElementById('coPlayBtn');
  var prevBtn = document.getElementById('coPrevBtn');
  var nextBtn = document.getElementById('coNextBtn');
  var volSlider = document.getElementById('coVolSlider');

  function formatTime(seconds) {
    if (!seconds || isNaN(seconds) || seconds < 0) return '0:00';
    var m = Math.floor(seconds / 60);
    var s = Math.floor(seconds % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function showPauseIcon() {
    playBtn.innerHTML = '<span class="co-pause-bar"></span><span style="width:2px"></span><span class="co-pause-bar"></span>';
    playBtn.classList.add('active');
  }
  function showPlayIcon() {
    playBtn.innerHTML = '<span class="co-tri-play"></span>';
    playBtn.classList.remove('active');
  }

  function loadTrack(index, autoplay) {
    currentTrack = index;
    xmLoaded = false;
    timeEl.textContent = '0:00 / 0:00';
    if (tickInterval) clearInterval(tickInterval);
    xmPlaying = false;
    showPlayIcon();
    var xhr = new XMLHttpRequest();
    xhr.open('GET', tracks[index].file, true);
    xhr.responseType = 'arraybuffer';
    xhr.onload = function() {
      if (xhr.status === 200 && xhr.response) {
        var loaded = XMPlayer.load(xhr.response);
        if (loaded && !XMPlayer.audioctx) XMPlayer.init();
        if (loaded) {
          xmLoaded = true;
          updateVolume();
          if (autoplay) xmPlay();
        }
      }
    };
    xhr.onerror = function() {};
    xhr.send();
  }

  function xmPlay() {
    if (!xmLoaded) { loadTrack(currentTrack, true); return; }
    XMPlayer.play();
    xmPlaying = true;
    showPauseIcon();
    startTicker();
  }
  function xmPause() {
    XMPlayer.pause();
    xmPlaying = false;
    showPlayIcon();
    if (tickInterval) clearInterval(tickInterval);
  }
  function toggleXmPlay() {
    if (XMPlayer.audioctx && XMPlayer.audioctx.state === 'suspended') XMPlayer.audioctx.resume();
    if (xmPlaying) xmPause();
    else xmPlay();
  }
  function nextTrack() {
    var next = (currentTrack + 1) % tracks.length;
    loadTrack(next, xmPlaying);
  }
  function prevTrack() {
    var prev = (currentTrack - 1 + tracks.length) % tracks.length;
    loadTrack(prev, xmPlaying);
  }
  function updateVolume() {
    if (XMPlayer.audioctx && XMPlayer.gainNode) XMPlayer.gainNode.gain.value = volSlider.value / 100;
  }
  function startTicker() {
    var hasProgressed = false;
    if (tickInterval) clearInterval(tickInterval);
    tickInterval = setInterval(function() {
      if (!xmPlaying || !XMPlayer.audioctx) return;
      try {
        var songpos = XMPlayer.cur_songpos || 0;
        var songlen = XMPlayer.xm.songpats ? XMPlayer.xm.songpats.length : 1;
        var row = XMPlayer.cur_row || 0;
        var numrows = 64;
        var bpm = XMPlayer.xm.bpm || 125;
        var tempo = XMPlayer.xm.tempo || 6;
        var secPerRow = (2.5 / bpm) * tempo;
        var elapsedRows = songpos * numrows + row;
        var totalRows = songlen * numrows;
        var elapsed = elapsedRows * secPerRow;
        var total = totalRows * secPerRow;
        timeEl.textContent = formatTime(elapsed) + ' / ' + formatTime(total);
        if (songpos > 0 || row > 0) hasProgressed = true;
        if (hasProgressed && songpos === 0 && row === 0) {
          hasProgressed = false;
          nextTrack();
        }
      } catch(e) {}
    }, 250);
  }
  playBtn.addEventListener('click', toggleXmPlay);
  nextBtn.addEventListener('click', nextTrack);
  prevBtn.addEventListener('click', prevTrack);
  volSlider.addEventListener('input', updateVolume);

  // ============================================================
  // STATS PANEL
  // ============================================================
  function updateStatsPanel() {
    var rep = '—';
    if (flags.handleStyle === 'leetspeak') rep = 'LEET';
    else if (flags.handleStyle === 'movie') rep = 'MOVIE';
    else if (flags.handleStyle === 'oldschool') rep = 'OLD SCHOOL';
    else if (flags.handleStyle === 'cryptic') rep = 'CRYPTIC';
    else if (flags.handle) rep = 'NEUTRAL';
    document.getElementById('coStatReputation').textContent = rep;
    var momPercent = ((flags.momSuspicion || 0) / 3) * 100;
    document.getElementById('coStatMom').textContent = Math.floor(momPercent) + '%';
    document.getElementById('coMomMeter').style.width = momPercent + '%';
    var endingCount = endingsFound.length;
    document.getElementById('coStatEndings').textContent = endingCount + '/9';
    document.getElementById('coStatNotebook').textContent = flags.has_phrack ? '✓' : '✗';
    document.getElementById('coStatHandle').textContent = flags.handle || '—';
  }

  // Stats toggle
  var statsPanel = document.getElementById('coStatsPanel');
  document.getElementById('coStatsToggle').addEventListener('click', function() {
    statsPanel.classList.toggle('visible');
  });

  // ============================================================
  // GAME ENGINE
  // ============================================================
  var labelEl = document.getElementById('coSceneLabel');
  var textEl = document.getElementById('coSceneText');
  var choicesEl = document.getElementById('coChoices');
  var placeholderEl = document.getElementById('coImagePlaceholder');
  var rightEl = document.getElementById('coRight');

  function renderScene(id) {
    var scene = scenes[id];
    if (!scene) return;

    if (scene.ending) recordEnding(id);

    labelEl.textContent = scene.label || '';

  var imgEl = document.getElementById('coSceneImage');
  var sceneImg = scene.image || 'https://i.imgur.com/jUwiUCt.png';
    if (sceneImg) {
      if (!imgEl) {
        imgEl = document.createElement('img');
        imgEl.id = 'coSceneImage';
        imgEl.style.cssText = 'width:100%;height:100%;object-fit:contain;object-position:center;display:block;border:none!important;border-radius:0!important;';
        rightEl.insertBefore(imgEl, placeholderEl);
      }
      imgEl.src = sceneImg;
      imgEl.alt = scene.imageDesc || '';
      imgEl.style.display = 'block';
      placeholderEl.style.display = 'none';
    } else {
      if (imgEl) imgEl.style.display = 'none';
      placeholderEl.style.display = 'flex';
      placeholderEl.textContent = scene.imageDesc || '';
    }

    textEl.innerHTML = '';
    if (scene.dynamic && id === 'custom_handle') {
      var lines = [
        '<span class="dim"><GL1TCH></span> huh',
        '<span class="dim"><RAZOR></span> never heard of you',
        '<span class="accent"><PHANTOM></span> everyone starts somewhere'
      ];
      var comment = getHandleComment(flags.handleStyle);
      if (comment) lines.unshift(comment);
      lines.forEach(function(line) {
        var p = document.createElement('p');
        p.innerHTML = formatIRCLine(line);
        textEl.appendChild(p);
      });
      var askP = document.createElement('p');
      askP.innerHTML = '<span class="accent"><PHANTOM></span> so what do you do, ';
      var handleSpan = document.createElement('span');
      handleSpan.className = 'sys';
      handleSpan.textContent = flags.handle;
      askP.appendChild(handleSpan);
      askP.appendChild(document.createTextNode('?'));
      textEl.appendChild(askP);
    } else {
      (scene.text || []).forEach(function(line) {
        var p = document.createElement('p');
        p.innerHTML = formatIRCLine(line);
        textEl.appendChild(p);
      });
    }
    setTimeout(function() {
      textEl.scrollTop = 0;
    }, 10);

    choicesEl.innerHTML = '';
    if (scene.handleInput) {
      renderHandleInput();
      return;
    }
    (scene.choices || []).forEach(function(choice) {
      var btn = document.createElement('div');
      btn.className = 'co-choice';
      var letter = document.createElement('span');
      letter.className = 'co-choice-letter';
      letter.textContent = choice.letter + '.';
      btn.appendChild(letter);
      btn.appendChild(document.createTextNode(' ' + choice.text));
      btn.addEventListener('click', function() {
        if (choice.flag) flags[choice.flag] = true;
        if (choice.restart) {
          flags = { has_phrack: false, handle: '', coldboot_warned: false, momSuspicion: 0, handleStyle: 'normal' };
        }
        renderScene(choice.next);
      });
      choicesEl.appendChild(btn);
    });

    if (scene.onLoad) scene.onLoad();
    updateStatsPanel();
  }

  function renderHandleInput() {
    var wrap = document.createElement('div');
    wrap.id = 'coHandleWrap';
    var input = document.createElement('input');
    input.id = 'coHandleInput';
    input.type = 'text';
    input.maxLength = 20;
    input.placeholder = 'enter handle...';
    wrap.appendChild(input);
    var error = document.createElement('div');
    error.id = 'coHandleError';
    wrap.appendChild(error);
    var btn = document.createElement('div');
    btn.id = 'coHandleSubmit';
    btn.textContent = 'lock it in';
    wrap.appendChild(btn);

    function submit() {
      var raw = input.value.trim();
      var result = validateHandle(raw);
      if (!result.ok) {
        error.textContent = result.msg;
        error.style.display = 'block';
        return;
      }
      flags.handle = raw;
      flags.handleStyle = analyzeHandle(raw);
      renderScene('custom_handle');
    }

    btn.addEventListener('click', submit);
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') submit();
    });
    choicesEl.appendChild(wrap);
    input.focus();
  }

  // Expose globally for scenes.js
  window.renderScene = renderScene;
  window.addMomSuspicion = addMomSuspicion;
  window.flags = flags;

  // Start the game
  renderScene('bedroom');
})();