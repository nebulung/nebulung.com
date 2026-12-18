---
layout: page
title: "About"
permalink: /about/
description: "about"
---

<div class="profile-wrap" align="center">
<img style="border: 0; opacity: 1.0; filter: alpha(opacity=100); -webkit-box-shadow: none; -moz-box-shadow: none; box-shadow: none; display: block;" src="{{ '/filez/selfie.gif' | relative_url }}" />
<div class="typewriter-overlay">
<span class="typewriter-text" id="tw"></span>
</div>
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
<nav class="link-list" aria-label="Elsewhere">
<a href="mailto:unsound@gmail.com"><span class="ll-name">Email</span><span class="ll-note">unsound@gmail.com</span></a>
<a href="https://github.com/tacojones"><span class="ll-name">GitHub</span><span class="ll-note">themes, desklets, code</span></a>
<a href="https://soundcloud.com/unsound-1"><span class="ll-name">SoundCloud</span><span class="ll-note">tracks and experiments</span></a>
<a href="https://open.spotify.com/show/4ljNvW7owCfxiCgqdyYRDJ"><span class="ll-name">Podcast</span><span class="ll-note">on Spotify</span></a>
<a href="https://nebulung.itch.io"><span class="ll-name">itch.io</span><span class="ll-note">finished games</span></a>
<a href="https://www.instagram.com/n3bulung"><span class="ll-name">Instagram</span><span class="ll-note">@n3bulung</span></a>
</nav>

<div class="ready-player-1"  style="margin-bottom: 24px;">
<audio crossorigin preload="none" loop>
<source src="{{ '/filez/nebula.mp3' | relative_url }}" type="audio/mpeg">
</audio>
</div>

## Projects

### [The Akralith]({{ '/akralith/' | relative_url }})

A parchment-styled grimoire in 29 chapters — Ether, Xal'tharoth the Devourer, rituals and wards, artifacts, prophecies, and the Etherbound Order.

### [Sector 7G]({{ '/sector7g/' | relative_url }})

A Matrix fan-game guide and character site.

### [Games]({{ '/games/' | relative_url }})

Browser games in progress, playable inline — Arcology, Crash Override 1995, Neuromesh, and more. Finished games live on [itch.io](https://nebulung.itch.io), including [Y'all](https://nebulung.itch.io/yall), a Backrooms found-footage horror game.

### [Themes]({{ '/skins/' | relative_url }})

Desktop and music-player skins, including Diehard4 — dark navy and burnt orange, colors sampled from the film. The current Cinnamon version is on [GitHub](https://github.com/tacojones/DieHard4-Cinnamon).

### Code

Linux desklets, dotfiles, startpages, and other small tools on [GitHub](https://github.com/tacojones) — including [Music Now Playing](https://github.com/tacojones/MusicNowPlaying-Cinnamon) and [Podcasts](https://github.com/tacojones/Podcasts-Cinnamon) for Cinnamon, and blogg, a flat-file PHP blog engine.

### Music

Tracks and experiments on [SoundCloud](https://soundcloud.com/unsound-1).
