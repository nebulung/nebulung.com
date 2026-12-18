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
