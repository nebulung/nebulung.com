---
layout: post
title: "Random obsolete projects"
date: 2025-04-06 11:01:41
categories: ["art"]
tags: ["art", "fiction"]
description: "Random obsolete projects"
htmly_type: post
published: false
---

<style>
@font-face {
  font-family: 'pixelmix';
  src: url('/filez/fonts/pixelmix.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}
.hacker-text {
  background-color: rgba(0, 0, 0, 0.08);
  position: relative;
  width: 100%;
  height: 290px;
  margin: 0 auto;
  padding: 40px;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid #13212a;
  filter: blur(0.5px);
  text-shadow: 1px 1px 0 #0e1a2120;
  -webkit-box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);
  -moz-box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);
  box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);
}

.hacker-text video {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  transform: translate(-50%, -50%);
  object-fit: cover;
  z-index: 0;
  opacity: 0.22;
  filter: blur(1.8px);
}

.hacker-text::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0.5;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(10, 25, 30, 0.22) 0px,
    rgba(10, 25, 30, 0.22) 1px,
    rgba(150, 200, 220, 0.05) 2px,
    rgba(150, 200, 220, 0.05) 3px
  );
  mix-blend-mode: overlay;
  animation: scanlines 1.2s linear infinite;
  opacity: 0.25;
}

@keyframes scanlines {
  from { background-position: 0 0; }
  to { background-position: 0 3px; }
}

.hacker-text::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0.7;
  pointer-events: none;
  background: rgba(255,255,255,0.02);
  animation: flicker 0.08s infinite alternate;
  box-shadow:
    inset 0 0 80px rgba(0,0,0,0.6),
    inset 0 0 40px rgba(80,200,255,0.08);
  border-radius: 8px;
}

@keyframes flicker {
  from { opacity: 0.05; }
  to { opacity: 0.07; }
}

.hacker-text pre, .hacker-text code {
  position: relative;
  z-index: 1;
  font-family: "pixelmix", "Lato", "Open Sans Condensed", "Open Sans", sans-serif;
  font-size: 8px;
  line-height: 11px;
  color: #456B4A;
  background: transparent;
  border: 0;
  box-shadow: none;
  filter: blur(0.4px);
  opacity: 0.9;
}

@keyframes blink-once {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.blink-animation {
  animation: blink-once 0.1s ease-in-out 1;
}

.cursor {
  display: inline-block;
  width: 6px;
  height: 10px;
  background-color: #456B4A;
  margin-left: 2px;
  animation: cursor-blink 0.7s infinite;
}

@keyframes cursor-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
</style>

<div class="hacker-text">
<video autoplay muted loop playsinline>
<source src="https://i.imgur.com/JpPH2kS.mp4" type="video/mp4">
    Your browser does not support the video tag.
</video>
<pre id="terminal-output"></pre>
</div>

<script>
const terminalText = `[ACCESSING ARCHIVE://OBSOLETE_PROJECTS]
STATUS: *DEPRECATED* / *GHOSTWARE*
ORIGIN NODE: NEBULUNG </br></br>
▸<a href="/akralith" target="_blank">The Akralith</a>
// a fictional book for a fictional world </br></br>
▸<a href="/sector7g/index.html" target="_blank">Sector 7G</a>
// sci-fi TTRPG lost in static corridors  </br></br>
▸<a href="https://github.com/tacojones/blogg" target="_blank">blogg</a>
// flat-file PHP blog engine / relic protocol </br></br>
END OF LINE_`;

const output = document.getElementById('terminal-output');
const hackerBox = document.querySelector('.hacker-text');
let i = 0;
const speed = 8; // milliseconds per character (adjust for faster/slower typing)

function typeWriter() {
  if (i < terminalText.length) {
    // Build up the visible text character by character
    const visibleText = terminalText.substring(0, i + 1);
    output.innerHTML = visibleText;
    i++;
    setTimeout(typeWriter, speed);
  } else {
    // Typing complete - blink just the text once
    setTimeout(() => {
      output.classList.add('blink-animation');
      // Remove the class after animation completes
      setTimeout(() => {
        output.classList.remove('blink-animation');
      }, 300);
    }, 100);
  }
}

// Start typing when page loads
window.addEventListener('load', () => {
  setTimeout(typeWriter, 200); // Small delay before starting
});
</script>