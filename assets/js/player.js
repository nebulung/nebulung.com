/**
 * NebuPlayer — minimal multi-instance audio player
 * Replaces GreenAudioPlayer. No library dependency.
 * Usage: new NebuPlayer(wrapperElement)
 * The wrapper element should contain an <audio> tag.
 * Add class "ready-player" to auto-init via layout.html.php.
 */

(function(global) {
    'use strict';

    var PLAY_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 18 24"><path d="M18 12L0 24V0"/></svg>';
    var PAUSE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 18 24"><path d="M0 0h6v24H0zM12 0h6v24h-6z"/></svg>';
    var VOL_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path d="M14.667 0v2.747c3.853 1.146 6.666 4.72 6.666 8.946 0 4.227-2.813 7.787-6.666 8.934v2.76C20 22.173 24 17.4 24 11.693 24 5.987 20 1.213 14.667 0zM18 11.693c0-2.36-1.333-4.386-3.333-5.373v10.707c2-.947 3.333-2.987 3.333-5.334zm-18-4v8h5.333L12 22.36V1.027L5.333 7.693H0z"/></svg>';

    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    function formatTime(s) {
        var m = Math.floor(s / 60);
        return pad(m) + ':' + pad(Math.floor(s % 60));
    }

    function NebuPlayer(wrapper) {
        if (!wrapper) return;

        // Find or locate the audio element inside wrapper
        var audio = wrapper.querySelector('audio');
        if (!audio) return;

        // Build player DOM
        var html = [
            '<div class="nebu-player">',
                '<button class="nebu-player__play" aria-label="Play" type="button">',
                    PLAY_ICON,
                '</button>',
                '<span class="nebu-player__time">00:00 / 00:00</span>',
                '<div class="nebu-player__track" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">',
                    '<div class="nebu-player__progress"></div>',
                    '<div class="nebu-player__pin"></div>',
                '</div>',
                '<div class="nebu-player__vol">',
                    '<button class="nebu-player__vol-btn" aria-label="Toggle mute" type="button">',
                        VOL_ICON,
                    '</button>',
                '</div>',
            '</div>'
        ].join('');

        // Insert player before the audio element
        audio.insertAdjacentHTML('beforebegin', html);
        audio.style.display = 'none';

        var playerEl    = wrapper.querySelector('.nebu-player');
        var playBtn     = playerEl.querySelector('.nebu-player__play');
        var timeEl      = playerEl.querySelector('.nebu-player__time');
        var track       = playerEl.querySelector('.nebu-player__track');
        var progress    = playerEl.querySelector('.nebu-player__progress');
        var pin         = playerEl.querySelector('.nebu-player__pin');
        var volBtn      = playerEl.querySelector('.nebu-player__vol-btn');

        var dragging = false;
        audio.volume = 0.81; // ignored on iOS, where volume is read-only

        // --- Play / pause ---
        function setPlaying(playing) {
            playBtn.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
            playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
        }

        playBtn.addEventListener('click', function() {
            if (audio.paused) {
                // play() returns a promise on modern browsers; a rejection
                // (autoplay policy, bad source) shouldn't be left unhandled.
                var p = audio.play();
                if (p && typeof p.catch === 'function') {
                    p.catch(function() { setPlaying(false); });
                }
            } else {
                audio.pause();
            }
        });

        audio.addEventListener('play',  function() { setPlaying(true); });
        audio.addEventListener('pause', function() { setPlaying(false); });
        audio.addEventListener('ended', function() {
            setPlaying(false);
            audio.currentTime = 0;
            updateProgress();
        });

        // --- Time display ---
        function updateProgress() {
            var cur = audio.currentTime || 0;
            var dur = audio.duration || 0;
            var pct = dur ? (cur / dur * 100) : 0;
            progress.style.width = pct + '%';
            pin.style.left = pct + '%';
            track.setAttribute('aria-valuenow', Math.round(pct));
            timeEl.textContent = formatTime(cur) + ' / ' + (dur ? formatTime(dur) : '00:00');
        }

        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('loadedmetadata', updateProgress);

        // --- Seek via click on track ---
        function seekTo(event) {
            var rect = track.getBoundingClientRect();
            if (!rect.width) return;
            var point = event.touches && event.touches.length ? event.touches[0] : event;
            var clientX = point.clientX;
            if (typeof clientX !== 'number') return;
            var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            if (audio.duration) {
                audio.currentTime = ratio * audio.duration;
            }
        }

        track.addEventListener('click', function(e) {
            seekTo(e);
        });

        // Drag support
        track.addEventListener('mousedown', function(e) {
            dragging = true;
            seekTo(e);
            e.preventDefault();
        });

        document.addEventListener('mousemove', function(e) {
            if (dragging) seekTo(e);
        });

        document.addEventListener('mouseup', function() {
            dragging = false;
        });

        // Touch
        track.addEventListener('touchstart', function(e) {
            dragging = true;
            seekTo(e);
        }, { passive: true });

        document.addEventListener('touchmove', function(e) {
            if (dragging) seekTo(e);
        }, { passive: true });

        // touchcancel too: otherwise a cancelled touch (incoming call, system
        // gesture, scroll takeover) left dragging = true, and every later
        // touch anywhere on the page would seek the audio.
        function stopDrag() { dragging = false; }
        document.addEventListener('touchend', stopDrag);
        document.addEventListener('touchcancel', stopDrag);

        // Keyboard seek on track
        track.addEventListener('keydown', function(e) {
            if (!audio.duration) return;
            var step = 5;
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                audio.currentTime = Math.max(0, audio.currentTime - step);
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                audio.currentTime = Math.min(audio.duration, audio.currentTime + step);
            }
        });

        // --- Volume / mute toggle ---
        // Use audio.muted, not volume = 0: iOS ignores writes to volume, so
        // the old toggle silently did nothing on iPhone/iPad.
        volBtn.addEventListener('click', function() {
            audio.muted = !audio.muted;
            volBtn.style.opacity = audio.muted ? '0.3' : '1';
            volBtn.setAttribute('aria-pressed', audio.muted ? 'true' : 'false');
        });
    }

    global.NebuPlayer = NebuPlayer;

})(typeof window !== 'undefined' ? window : this);
