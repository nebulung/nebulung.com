---
layout: page
title: "About"
permalink: /about/
description: "about"
---

<div class="profile-wrap" align="center">
<img style="border: 0; opacity: 1.0; filter: alpha(opacity=100); -webkit-box-shadow: none; -moz-box-shadow: none; box-shadow: none; display: block; width: auto; max-width: 392px;" src="{{ '/filez/selfie.gif' | relative_url }}" />
</div>
<style>
audio {opacity:0.25;transition: opacity 0.5s ease-in-out; }
audio:hover {opacity:0.65}
.social-links {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 40px 0;
    font-family: pixelmix, monospace;
    font-size: 8px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
}
.social-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 0 10px;
    color: #33556a;
    text-decoration: none;
    transition: color 0.15s ease;
    line-height: 1;
}
.social-link:visited {
    color: #33556a;
}
.social-link:hover {
    color: #4a724e;
}
.social-link svg {
    width: 10px;
    height: 10px;
    stroke: #4a724e;
    fill: none;
    stroke-width: 1.5;
    stroke-linecap: square;
    stroke-linejoin: miter;
    flex-shrink: 0;
}
.social-link:hover svg {
    animation: icon-blink 0.6s step-end infinite;
}
@keyframes icon-blink {
    0%, 100% { stroke: #3A477D; opacity: 1; }
    50% { opacity: 0; }
}
.social-sep {
    color: #243540;
    font-family: pixelmix, monospace;
    font-size: 12px;
    user-select: none;
    display: none;
}
</style>
<div class="ready-player-1"  style="margin-bottom: 24px;">
<audio preload="none" loop>
<source src="{{ '/filez/nebula.mp3' | relative_url }}" type="audio/mpeg">
</audio>
</div>

<nav class="link-list" aria-label="Elsewhere">
<a href="mailto:unsound@gmail.com"><span class="ll-name">Email</span><span class="ll-note">unsound@gmail.com</span></a>
<a href="https://github.com/tacojones"><span class="ll-name">GitHub</span><span class="ll-note">themes, desklets, code</span></a>
<a href="https://soundcloud.com/unsound-1"><span class="ll-name">SoundCloud</span><span class="ll-note">tracks and experiments</span></a>
<a href="https://nebulung.itch.io"><span class="ll-name">itch.io</span><span class="ll-note">finished games</span></a>
</nav>

<nav class="link-list" aria-label="Projects">
<a href="{{ '/akralith/' | relative_url }}"><span class="ll-name">The Akralith</span><span class="ll-note">parchment grimoire, 29 chapters</span></a>
<a href="{{ '/sector7g/' | relative_url }}"><span class="ll-name">Sector 7G</span><span class="ll-note">Matrix fan-game guide</span></a>
<a href="https://nebulung.itch.io"><span class="ll-name">Games</span><span class="ll-note">finished games, including Y'all</span></a>
<a href="{{ '/skins/' | relative_url }}"><span class="ll-name">Themes</span><span class="ll-note">Diehard4 and other skins</span></a>
<a href="https://github.com/tacojones"><span class="ll-name">Code</span><span class="ll-note">desklets, dotfiles, blogg</span></a>
<a href="https://soundcloud.com/unsound-1"><span class="ll-name">Music</span><span class="ll-note">tracks and experiments</span></a>
</nav>
