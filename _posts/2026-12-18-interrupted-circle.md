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

<div class="video-cover" markdown="0" style="position: relative; cursor: pointer;">
<img src="{{ '/filez/opening_doom_wizard_poster.svg' | relative_url }}" alt="Opening cinematic still" style="width: 100%; display: block; border: 1px solid #13222b; border-radius: 4px;">
<span class="video-cover__overlay" style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; background: radial-gradient(ellipse at center, rgba(13,24,32,0.15) 0%, rgba(13,24,32,0.55) 100%); border-radius: 4px; pointer-events: none;">
<span style="font-family: 'pixelmix', monospace; font-size: 20px; letter-spacing: 0.35em; text-transform: uppercase; color: #d7e6ee; text-shadow: 0 2px 18px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.9); padding-left: 0.35em;">No Gods Below</span>
<span style="width: 64px; height: 64px; border: 1px solid rgba(215,230,238,0.55); border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(13,24,32,0.45); box-shadow: 0 4px 24px rgba(0,0,0,0.6);">
<svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#d7e6ee"/></svg>
</span>
</span>
<video preload="none" playsinline style="width: 100%; display: none; border: 1px solid #13222b; border-radius: 4px; background: #0d1820;">
<source src="{{ '/filez/opening_doom_wizard_720p.mp4' | relative_url }}" type="video/mp4">
</video>
</div>
<script>
document.querySelectorAll('.video-cover').forEach(function (wrap) {
  var img = wrap.querySelector('img'), vid = wrap.querySelector('video');
  wrap.addEventListener('click', function () {
    if (vid.style.display === 'none') {
      img.style.display = 'none'; wrap.querySelector('.video-cover__overlay').style.display = 'none'; vid.style.display = 'block'; vid.play();
    } else if (vid.paused) { vid.play(); } else { vid.pause(); }
  });
  vid.addEventListener('ended', function () {
    vid.style.display = 'none'; img.style.display = 'block'; wrap.querySelector('.video-cover__overlay').style.display = 'flex';
  });
});
</script>
