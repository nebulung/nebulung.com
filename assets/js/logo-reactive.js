// Audio-reactive logo: while any <audio> on the page plays, the scrolling
// texture behind the logo cutout speeds up with the bass and shifts hue.
// Does nothing if WebAudio is unavailable. Audio from another site is left
// alone unless its tag has crossorigin (see canAnalyse).
(function () {
  var top = document.getElementById('top');
  if (!top || !window.AudioContext) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx = null, analyser = null, data = null, raf = null;
  var pos = 0, last = 0, level = 0;
  var hooked = new WeakSet();

  // Browsers silence another site's audio once it goes through WebAudio,
  // unless the tag has crossorigin and that site allows it (CORS).
  function canAnalyse(audio) {
    if (audio.crossOrigin !== null) return true;
    var source = audio.querySelector('source');
    var src = audio.currentSrc || audio.src || (source && source.src);
    try { return new URL(src, location.href).origin === location.origin; }
    catch (e) { return false; }
  }

  function ensureGraph(audio) {
    if (!ctx) {
      ctx = new AudioContext();
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.75;
      data = new Uint8Array(analyser.frequencyBinCount);
      analyser.connect(ctx.destination);
    }
    // iOS: only route through WebAudio once the context is actually
    // running; hooking into a suspended context silences playback.
    var hook = function () {
      if (ctx.state !== 'running' || hooked.has(audio)) return;
      try {
        var src = ctx.createMediaElementSource(audio);
        src.connect(analyser);
        hooked.add(audio);
      } catch (e) { /* already hooked elsewhere; leave audio alone */ }
    };
    if (ctx.state === 'suspended') ctx.resume().then(hook).catch(function () {});
    else hook();
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(50, t - last); last = t;
    analyser.getByteFrequencyData(data);
    // Bass bins only (roughly 20-200 Hz at 44.1kHz, fftSize 256)
    var sum = 0, n = 6;
    for (var i = 1; i <= n; i++) sum += data[i];
    var bass = sum / n / 255;
    level += (bass - level) * 0.35;
    // Constant scroll ~73px/s (2048px / 28s); only hue/saturation react
    pos = (pos + dt * 0.073) % 2048;
    top.style.setProperty('--logo-pos', pos.toFixed(1) + 'px');
    top.style.setProperty('--logo-hue', (level * -70).toFixed(1) + 'deg');
    top.style.setProperty('--logo-sat', (1 + level * 0.9).toFixed(2));
  }

  function start(audio) {
    if (!canAnalyse(audio)) return;
    ensureGraph(audio);
    top.classList.add('logo-reactive');
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function stop() {
    // paused is a property, not an attribute, so a CSS selector can't see it.
    var playing = Array.prototype.some.call(document.querySelectorAll('audio'),
      function (a) { return !a.paused && !a.ended; });
    if (playing) return;
    if (raf) cancelAnimationFrame(raf);
    raf = null; level = 0;
    top.classList.remove('logo-reactive');
    top.style.removeProperty('--logo-pos');
    top.style.removeProperty('--logo-hue');
    top.style.removeProperty('--logo-sat');
  }

  document.addEventListener('play', function (e) {
    if (e.target.tagName === 'AUDIO') start(e.target);
  }, true);
  document.addEventListener('pause', stop, true);
  document.addEventListener('ended', stop, true);
})();
