---
layout: page
title: "Arcology"
permalink: /games/arcology/
description: "A Solo Data Heist Game"
---

<style>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

@font-face {
  font-family: 'pixelmix';
  src: url('/themes/nebutheme2/fonts/pixelmix.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}

  :root {
    --bg: #0e1920;
    --bg-deep: #0a1218;
    --border: #17252d;
    --dim: #3a5050;
    --mid: #66767f;
    --bright: #507A95;
    --cyan: #467086;
    --green: #4a724e;
    --red: #7B5D56;
    --violet: #3D3B6D;
  }

 * { box-sizing: border-box; margin: 0; padding: 0; }

.game {
  font-family: 'pixelmix', monospace !important;
  font-size: 8px;
  line-height: 1.6;
  -webkit-font-smoothing: none;
  -moz-osx-font-smoothing: unset;
  color: var(--mid);
  max-width: 570px;
  width: 100%;
  border: 1px solid var(--border);
  background: var(--bg);
  border-radius: 6px;
  opacity: 0.8;
  -webkit-box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);
  -moz-box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);
  box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);
}

.game *:not([class^="fa-"]):not(.fa-solid):not(.fa-regular):not(.fa-brands) {
  font-family: inherit !important;
}

  /* ======= HEADER ======= */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 8px;
    border-bottom: 1px solid var(--border);
    color: var(--dim);
    text-transform: uppercase;
    letter-spacing: 0.15em;
  }

  .header .title {
    color: var(--green);
    letter-spacing: 0.25em;
  }

  /* ======= MAP CONTAINER ======= */
  .map-wrap {
    border-bottom: 1px solid var(--border);
    padding: 8px;
    background: var(--bg-deep) url(https://i.imgur.com/1ReeeTQ.png) bottom right;
    position: relative;
    height: 185px;
  }

  .map-lines {
    position: absolute;
    top: 8px;
    left: 8px;
    right: 8px;
    bottom: 8px;
    pointer-events: none;
  }

  .map-lines svg {
    width: 100%;
    height: 100%;
  }

  /* ======= ZONE NODES (HTML) ======= */
  .node {
    position: absolute;
    padding: 5px 7px;
    font-size: 8px;
    line-height: 1.5;
    cursor: default;
    min-width: 88px;
  }

  .node .node-name {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .node .node-name .ico {
    font-size: 8px;
    width: 10px;
    text-align: center;
  }

  .node .node-tag {
    margin-top: 1px;
    padding-left: 14px;
  }

  /* --- explored --- */
  .node.explored {
    background: #1a2a30;
    border: 1px solid #1e3038;
  }

  .node.explored .node-name { color: var(--mid); }
  .node.explored .ico { color: var(--dim); }
  .node.explored .node-tag { color: var(--green); }

  /* --- active --- */
  .node.active {
    background: var(--bg-deep);
    border: 1px solid var(--cyan);
    box-shadow: 0 0 6px rgba(70, 112, 134, 0.12);
  }

  .node.active .node-name { color: var(--bright); }
  .node.active .ico { color: var(--cyan); }
  .node.active .node-tag { color: var(--red); }

  .node.active::before {
    content: "▸";
    position: absolute;
    left: -9px;
    top: 5px;
    color: var(--cyan);
    font-size: 20px;
    animation: pulse 2.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  /* --- unknown --- */
  .node.unknown {
    background: #111e26;
    border: 1px dashed var(--border);
  }

  .node.unknown .node-name { color: var(--dim); }
  .node.unknown .ico { color: #17252d; }
  .node.unknown .node-tag { color: var(--dim); }

  /* --- hazard variant --- */
  .node.explored.hazard .node-tag { color: var(--red); }
  .node.explored.hazard .ico { color: var(--red); }

  /* ======= STATS BAR ======= */
  .stats {
    display: flex;
    border-bottom: 1px solid var(--border);
  }

  .stats-group {
    flex: 1;
    padding: 5px 8px;
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .stats-group + .stats-group {
    border-left: 1px solid var(--border);
  }

  .stats .lbl { color: var(--dim); text-transform: uppercase; letter-spacing: 0.1em; }
  .stats .v { color: var(--mid); }
  .stats .v-ok { color: var(--green); }
  .stats .v-w { color: var(--red); }
  .stats .op-ico { color: var(--cyan); font-size: 8px; }

  /* ======= LOG ======= */
  .log {
    min-height: 190px;
    max-height: 250px;
    overflow-y: auto;
    padding: 6px 8px;
    line-height: 1.8;
    scrollbar-width: thin;
    scrollbar-color: #1e3038 #0a1218;
  }

  .log::-webkit-scrollbar { width: 4px; }
  .log::-webkit-scrollbar-track { background: #0a1218; }
  .log::-webkit-scrollbar-thumb { background: #1e3038; border-radius: 0; }
  .log::-webkit-scrollbar-thumb:hover { background: #467086; }

  .log div { margin-bottom: 1px; }
  .log .s { color: var(--dim); }
  .log .e { color: var(--cyan); }
  .log .w { color: var(--red); }
  .log .g { color: var(--green); }
  .log .p { color: var(--bright); }
  .log .d { color: #141e24; margin: 2px 0; user-select: none; }

  .log .ico-inline {
    font-size: 8px;
    vertical-align: baseline;
  }

  /* ======= INPUT ======= */
  .input {
   background: #00000010;
    border-top: 1px solid var(--border);
    padding: 5px 8px;
    display: flex;
    align-items: center;
  }

  .input .pr { color: var(--cyan); margin-right: 5px; }

  #gameInput::placeholder { color: #3a5050; }

  /* ======= FOOTER ======= */
  .footer {
    border-top: 1px solid var(--border);
    padding: 5px 8px;
    display: flex;
    gap: 14px;
    color: var(--dim);
  }

  .footer .v { color: var(--mid); }
  .footer .v-ok { color: var(--green); }
  .footer .v-w { color: var(--red); }
  .footer .ico-f { font-size: 8px; margin-right: 2px; }

  /* Audio button */
  .audio-btn { color: #3a5050; cursor: pointer; font-size: 8px; }
  .audio-btn:hover { color: #467086; }

</style>

<div class="game">

  <div class="header"></div>

  <div class="map-wrap"></div>

  <div class="stats"></div>

  <div class="log"></div>

  <div class="input">
    <span class="pr">$</span>
    <input type="text" id="gameInput" autofocus
      style="flex:1; background:transparent; border:none; color:#507A95;
      font-family:'pixelmix',monospace; font-size:8px; outline:none;
      -webkit-font-smoothing:none;"
      placeholder="type help for commands">
  </div>

  <div class="footer"></div>

</div>

<audio id="arcologyAudio" loop preload="none">
  <source src="/filez/Black_Ice_Protocol.mp3" type="audio/mpeg">
</audio>

<script src="/filez/arcology.js"></script>