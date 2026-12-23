// Pan/zoom lightbox for theme screenshots (Dec 21, 2026).
// Opens fit-to-screen; tap/click toggles 100% (natural size);
// drag to pan when zoomed; pinch to zoom on touch; wheel to zoom
// on desktop; Escape or close button exits. No dependencies.
(function () {
  'use strict';

  var overlay, img, closeBtn, hint;
  var scale = 1, fitScale = 1, tx = 0, ty = 0;
  var pointers = {};
  var lastDist = 0, lastX = 0, lastY = 0, moved = false, downTime = 0;

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'zoom-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Image viewer');
    img = document.createElement('img');
    img.alt = '';
    img.draggable = false;
    closeBtn = document.createElement('button');
    closeBtn.className = 'zoom-lightbox-close';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Close');
    hint = document.createElement('div');
    hint.className = 'zoom-lightbox-hint';
    hint.textContent = 'tap to zoom · drag to pan';
    overlay.appendChild(img);
    overlay.appendChild(closeBtn);
    overlay.appendChild(hint);
    document.body.appendChild(overlay);

    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      close();
    });
    overlay.addEventListener('pointerdown', onDown);
    overlay.addEventListener('pointermove', onMove);
    overlay.addEventListener('pointerup', onUp);
    overlay.addEventListener('pointercancel', onUp);
    overlay.addEventListener('wheel', onWheel, { passive: false });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });
  }

  function apply() {
    img.style.transform =
      'translate(-50%, -50%) translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
  }

  function clampPan() {
    var w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    var vw = window.innerWidth, vh = window.innerHeight;
    var maxX = Math.max(0, (w - vw) / 2), maxY = Math.max(0, (h - vh) / 2);
    tx = Math.min(maxX, Math.max(-maxX, tx));
    ty = Math.min(maxY, Math.max(-maxY, ty));
  }

  function setScale(next, cx, cy) {
    var prev = scale;
    scale = Math.min(4, Math.max(fitScale, next));
    if (cx !== undefined && prev !== scale) {
      // Keep the point under the cursor/finger stationary.
      var px = cx - window.innerWidth / 2, py = cy - window.innerHeight / 2;
      tx = px - (px - tx) * (scale / prev);
      ty = py - (py - ty) * (scale / prev);
    }
    if (scale <= fitScale + 0.001) { tx = 0; ty = 0; }
    clampPan();
    apply();
  }

  function open(src) {
    if (!overlay) build();
    img.onload = function () {
      fitScale = Math.min(
        window.innerWidth / img.naturalWidth,
        window.innerHeight / img.naturalHeight,
        1
      );
      scale = fitScale; tx = 0; ty = 0;
      apply();
    };
    img.src = src;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    img.removeAttribute('src');
  }

  function onDown(e) {
    if (e.target === closeBtn) return;
    overlay.setPointerCapture(e.pointerId);
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      var a = pointers[ids[0]], b = pointers[ids[1]];
      lastDist = Math.hypot(a.x - b.x, a.y - b.y);
    }
    lastX = e.clientX; lastY = e.clientY;
    moved = false; downTime = Date.now();
  }

  function onMove(e) {
    if (!pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      var a = pointers[ids[0]], b = pointers[ids[1]];
      var dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (lastDist > 0) {
        setScale(scale * (dist / lastDist), (a.x + b.x) / 2, (a.y + b.y) / 2);
      }
      lastDist = dist;
      moved = true;
    } else if (ids.length === 1) {
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      if (scale > fitScale + 0.001) {
        tx += dx; ty += dy;
        clampPan(); apply();
      }
      lastX = e.clientX; lastY = e.clientY;
    }
  }

  function onUp(e) {
    var wasTap = !moved && Date.now() - downTime < 300 &&
      Object.keys(pointers).length === 1;
    delete pointers[e.pointerId];
    lastDist = 0;
    // After a pinch, pan on from where the remaining finger is now.
    var rest = Object.keys(pointers);
    if (rest.length === 1) { lastX = pointers[rest[0]].x; lastY = pointers[rest[0]].y; }
    if (wasTap && e.target !== closeBtn) {
      // Toggle between fit and 100% (natural size).
      if (scale <= fitScale + 0.001) setScale(1, e.clientX, e.clientY);
      else setScale(fitScale);
    }
  }

  function onWheel(e) {
    e.preventDefault();
    setScale(scale * (e.deltaY < 0 ? 1.15 : 0.87), e.clientX, e.clientY);
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-zoom-src]');
    if (!trigger) return;
    e.preventDefault();
    open(trigger.getAttribute('data-zoom-src'));
  });
})();
