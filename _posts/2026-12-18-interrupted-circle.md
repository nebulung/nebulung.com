---
layout: post
title: "Interrupted Circle"
date: 2026-12-18 15:51:36
categories: ["games"]
tags: ["mordun"]
description: ""
---

There is a mark. An interrupted circle, with a single line entering it and ending inside. It is not a code. It does not want to be solved.

I have been building something in the dark for a while now. A canyon. A book you are allowed to refuse. A man who destroys entire worlds and is very polite about it.

He knows he is playing.

You are under no obligation to know.

That’s all you get for now.

<div class="video-cover" style="position: relative; cursor: pointer;">
<img src="{{ '/filez/opening_doom_wizard_poster.jpg?v=2' | relative_url }}" alt="Opening cinematic still" style="width: 100%; display: block; border: 1px solid #13222b; border-radius: 4px;">
<video preload="none" playsinline style="width: 100%; display: none; border: 1px solid #13222b; border-radius: 4px; background: #0d1820;">
<source src="{{ '/filez/opening_doom_wizard_720p.mp4' | relative_url }}" type="video/mp4">
</video>
</div>
<script>
document.querySelectorAll('.video-cover').forEach(function (wrap) {
  var img = wrap.querySelector('img'), vid = wrap.querySelector('video');
  wrap.addEventListener('click', function () {
    if (vid.style.display === 'none') {
      img.style.display = 'none'; vid.style.display = 'block'; vid.play();
    } else if (vid.paused) { vid.play(); } else { vid.pause(); }
  });
  vid.addEventListener('ended', function () {
    vid.style.display = 'none'; img.style.display = 'block';
  });
});
</script>
