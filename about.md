---
layout: page
title: "About"
permalink: /about/
description: "about"
---

<div class="profile-wrap" align="center">
<img style="border: 0; opacity: 1.0; filter: alpha(opacity=100); -webkit-box-shadow: none; -moz-box-shadow: none; box-shadow: none; display: block;" src="/filez/selfie.gif" />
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
<div class="social-links">
    <a href="mailto:unsound@gmail.com" class="social-link">
        <svg viewBox="0 0 16 16"><path d="M1 4l7 5 7-5"/><rect x="1" y="3" width="14" height="10"/></svg>
        <span>Email</span>
    </a>
    <span class="social-sep">•</span>
    <a href="https://github.com/tacojones" class="social-link">
        <svg viewBox="0 0 16 16"><path d="M8 1v10M5 8l3 3 3-3M4 15c0-2 1.5-3 4-3s4 1 4 3"/></svg>
        <span>GitHub</span>
    </a>
    <span class="social-sep">•</span>
    <a href="https://soundcloud.com/unsound-1" class="social-link">
        <svg viewBox="0 0 16 16"><path d="M1 9v-2M4 11V5M7 13V3M10 11V5M13 9v-2"/></svg>
        <span>SoundCloud</span>
    </a>
    <span class="social-sep">•</span>
    <a href="https://open.spotify.com/show/4ljNvW7owCfxiCgqdyYRDJ?si=00a2e4ae27b149b0" class="social-link">
        <svg viewBox="0 0 16 16"><circle cx="8" cy="10" r="2"/><path d="M8 8V2M4 5c2-1.5 6-1.5 8 0M5.5 7c1.2-.8 3.8-.8 5 0"/></svg>
        <span>Podcast</span>
    </a>
    <span class="social-sep">•</span>
    <a href="https://nebulung.itch.io" class="social-link">
        <svg viewBox="0 0 16 16"><path d="M8 2l5 6-5 6-5-6z"/></svg>
        <span>Itch.io</span>
    </a>
</div>
<div class="ready-player-1"  style="margin-bottom: 24px;">
<audio crossorigin preload="none" loop>
<source src="/filez/nebula.mp3" type="audio/mpeg">
</audio>
</div>