document.querySelectorAll('.gallery').forEach(function(gallery) {
    var main = gallery.querySelector('#current');
    if (!main) return;
    gallery.querySelectorAll('.imgs img').forEach(function(img) {
        // mouseover alone is unreliable on touch screens; click covers taps
        function show() { main.src = img.src; }
        img.addEventListener('mouseover', show);
        img.addEventListener('click', show);
    });
});

/* Crisp pixelmix: Firefox has no CSS switch to disable anti-aliasing,
   so pixelmix text is redrawn on canvas, glyph by glyph at integer
   positions, with alpha thresholded to hard pixels. */
(function () {
    function draw(canvas, text, color, spacing) {
        var ctx = canvas.getContext('2d');
        ctx.font = '8px pixelmix, monospace';
        var widths = [], total = 0, i, w;
        for (i = 0; i < text.length; i++) {
            w = Math.ceil(ctx.measureText(text[i]).width) + spacing;
            widths.push(w); total += w;
        }
        canvas.width = Math.max(total - spacing, 1);
        canvas.height = 10;
        ctx.font = '8px pixelmix, monospace';
        ctx.fillStyle = color;
        ctx.textBaseline = 'alphabetic';
        var x = 0;
        for (i = 0; i < text.length; i++) {
            ctx.fillText(text[i], x, 8);
            x += widths[i];
        }
        var img = ctx.getImageData(0, 0, canvas.width, canvas.height);
        var d = img.data;
        for (i = 3; i < d.length; i += 4) { d[i] = d[i] > 80 ? 255 : 0; }
        ctx.putImageData(img, 0, 0);
        canvas.style.width = canvas.width + 'px';
        canvas.style.height = '10px';
        canvas.style.verticalAlign = 'baseline';
        canvas.style.imageRendering = 'pixelated';
    }
    function process() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var nodes = [], node;
        while ((node = walker.nextNode())) {
            if (!node.nodeValue.trim()) continue;
            var parent = node.parentElement;
            if (!parent || parent.closest('script,style,canvas,.sr-only,pre,code,textarea')) continue;
            if (getComputedStyle(parent).whiteSpace.indexOf('pre') === 0) continue;
            var cs = getComputedStyle(parent);
            if (cs.fontFamily.indexOf('pixelmix') === -1) continue;
            nodes.push(node);
        }
        nodes.forEach(function (node) {
            var parent = node.parentElement;
            var cs = getComputedStyle(parent);
            var text = node.nodeValue.replace(/\s+/g, ' ');
            if (cs.textTransform === 'uppercase') text = text.toUpperCase();
            var spacing = Math.round(parseFloat(cs.letterSpacing) || 0);
            var canvas = document.createElement('canvas');
            canvas.setAttribute('aria-hidden', 'true');
            var sr = document.createElement('span');
            sr.className = 'sr-only';
            sr.textContent = node.nodeValue;
            sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
            node.parentNode.insertBefore(canvas, node);
            node.parentNode.insertBefore(sr, node);
            node.parentNode.removeChild(node);
            draw(canvas, text, cs.color, spacing);
            var link = parent.closest('a,button');
            if (link) {
                ['mouseenter', 'mouseleave', 'focus', 'blur'].forEach(function (ev) {
                    link.addEventListener(ev, function () {
                        /* color transitions over 0.15s; redraw after it settles */
                        setTimeout(function () {
                            draw(canvas, text, getComputedStyle(parent).color, spacing);
                        }, 180);
                    });
                });
            }
        });
    }
    if (document.fonts && document.fonts.load) {
        document.fonts.load('8px pixelmix').then(process);
    } else { process(); }
    var timer;
    new MutationObserver(function () {
        clearTimeout(timer); timer = setTimeout(process, 300);
    }).observe(document.body, { childList: true, subtree: true });
})();
