---
layout: page
title: "Neuromesh"
permalink: /games/neuromesh/
description: "#gm * { box-sizing: border-box; } /* ── TOOLBAR ── */ #gmToolbar { background: #0a1217; border: 1px solid #17252d; border-bottom: none;"
---

<div id="gm" style="max-width:570px;width:100%;font-family:'pixelmix','Courier New',monospace;font-size:8px;">

  <style>
    #gm * { box-sizing: border-box; }

    /* ── TOOLBAR ── */
    #gmToolbar {
      background: #0a1217;
      border: 1px solid #17252d;
      border-bottom: none;
      border-radius: 6px 6px 0 0;
      padding: 5px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    #gmTitle {
      color: #507A95;
      font-size: 8px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    #gmTitleSub {
      color: #2a3a3a;
      font-size: 8px;
      letter-spacing: 0.08em;
      margin-left: 6px;
    }

    #gmStatus {
      color: #2a3a3a;
      font-size: 8px;
      display: flex;
      gap: 10px;
    }

    #gmStatus .online { color: #4a724e; }

    /* ── MAIN SHELL ── */
    #gmShell {
      background: #0E1A22;
      border: 1px solid #17252d;
      border-top: none;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 460px;
    }

    /* ── THREE COLUMNS ── */
    #gmColumns {
      display: flex;
      flex: 1;
      min-height: 0;
    }

    /* ── LEFT SIDEBAR ── */
    #gmLeft {
      width: 120px;
      flex-shrink: 0;
      border-right: 1px solid #17252d;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #17252d #0a1217;
    }

    #gmLeft::-webkit-scrollbar { width: 3px; }
    #gmLeft::-webkit-scrollbar-track { background: #0a1217; }
    #gmLeft::-webkit-scrollbar-thumb { background: #17252d; border-radius: 2px; }

    .gm-panel {
      padding: 8px;
      border-bottom: 1px solid #17252d;
    }

    .gm-panel-title {
      color: #507A95;
      font-size: 8px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 6px;
    }

    .gm-stat-row {
      display: flex;
      justify-content: space-between;
      color: #426446;
      margin-bottom: 3px;
    }

    .gm-stat-label { color: #3B596D; }
    .gm-stat-value { color: #426446; }
    .gm-stat-value.highlight { color: #4a724e; }

    .gm-inv-item {
      color: #426446;
      margin-bottom: 3px;
      padding-left: 6px;
    }

    .gm-inv-item::before {
      content: '>';
      color: #3B596D;
      margin-right: 4px;
      margin-left: -6px;
    }

    /* ── CENTER CONTENT ── */
    #gmCenter {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    /* Scene image */
    #gmImageWrap {
      position: relative;
      height: 140px;
      overflow: hidden;
      border-bottom: 1px solid #17252d;
      background: #080e13;
    }

    #gmSceneImage {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
      filter: brightness(0.7) contrast(1.1);
    }

    #gmImageOverlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 40px;
      background: linear-gradient(transparent, #0E1A22);
    }

    #gmLocationTag {
      position: absolute;
      top: 6px;
      left: 8px;
      color: #507A95;
      font-size: 8px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      background: #0E1A22cc;
      padding: 2px 6px;
      border-radius: 2px;
    }

    #gmTimeTag {
      position: absolute;
      top: 6px;
      right: 8px;
      color: #2a3a3a;
      font-size: 8px;
      background: #0E1A22cc;
      padding: 2px 6px;
      border-radius: 2px;
    }

    /* Scene text */
    #gmSceneText {
      padding: 8px 10px;
      font-size: 8px;
      line-height: 1.7;
      color: #426446;
      flex: 1;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #17252d #0a1217;
    }

    #gmSceneText::-webkit-scrollbar { width: 4px; }
    #gmSceneText::-webkit-scrollbar-track { background: #0a1217; }
    #gmSceneText::-webkit-scrollbar-thumb { background: #17252d; border-radius: 2px; }
    #gmSceneText::-webkit-scrollbar-thumb:hover { background: #3B596D; }

    #gmSceneText p { margin: 0 0 6px 0; }
    #gmSceneText .dim { color: #2a3a3a; }
    #gmSceneText .accent { color: #507A95; }
    #gmSceneText .sys { color: #4a724e; }
    #gmSceneText .dialogue { color: #7B5D56; }

    /* ── RIGHT SIDEBAR ── */
    #gmRight {
      width: 130px;
      flex-shrink: 0;
      border-left: 1px solid #17252d;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #17252d #0a1217;
    }

    #gmRight::-webkit-scrollbar { width: 3px; }
    #gmRight::-webkit-scrollbar-track { background: #0a1217; }
    #gmRight::-webkit-scrollbar-thumb { background: #17252d; border-radius: 2px; }

    /* Action buttons */
    .gm-action {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px 8px;
      color: #507A95;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
      border-bottom: 1px solid #0a121740;
    }

    .gm-action:hover {
      background: #17252d40;
      color: #6c9e9e;
    }

    .gm-action-icon {
      color: #3B596D;
      flex-shrink: 0;
      width: 10px;
      text-align: center;
    }

    .gm-action-text {
      flex: 1;
    }

    .gm-action.disabled {
      color: #1e2e38;
      cursor: default;
      pointer-events: none;
    }

    .gm-action.disabled .gm-action-icon { color: #1e2e38; }

    /* Notes panel */
    .gm-notes {
      padding: 8px;
      color: #2a3a3a;
      font-size: 8px;
      line-height: 1.6;
      border-top: 1px solid #17252d;
      margin-top: auto;
    }

    .gm-notes-title {
      color: #3B596D;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 4px;
    }

    /* ── BOTTOM BAR (console) ── */
    #gmConsole {
      background: #0a1217;
      border-top: 1px solid #17252d;
      padding: 6px 10px;
      font-size: 8px;
      color: #2a3a3a;
      line-height: 1.5;
      max-height: 50px;
      overflow-y: auto;
    }

    #gmConsole .log-time { color: #17252d; }
    #gmConsole .log-sys { color: #4a724e; }
    #gmConsole .log-warn { color: #7B5D56; }

    /* ── FOOTER ── */
    #gmFooter {
      background: #0a1217;
      border: 1px solid #17252d;
      border-top: none;
      border-radius: 0 0 6px 6px;
      padding: 4px 10px;
      display: flex;
      justify-content: space-between;
      color: #17252d;
      font-size: 8px;
    }

    #gmFooter span { transition: color 0.15s; }
    #gmFooter span:hover { color: #3B596D; cursor: pointer; }

    /* Meter bars */
    .gm-meter {
      display: inline-block;
      width: 40px;
      height: 3px;
      background: #17252d;
      border-radius: 2px;
      overflow: hidden;
      vertical-align: middle;
      margin-left: 4px;
    }

    .gm-meter-fill {
      height: 100%;
      border-radius: 2px;
    }

    .gm-meter-fill.green { background: #4a724e; }
    .gm-meter-fill.blue { background: #3B596D; }
    .gm-meter-fill.orange { background: #7B5D56; }
    .gm-meter-fill.red { background: #6b3a3a; }
  </style>

  <!-- ── TOOLBAR ── -->
  <div id="gmToolbar">
    <div>
      <span id="gmTitle">neuromesh</span>
      <span id="gmTitleSub">// a text adventure in the sprawl</span>
    </div>
    <div id="gmStatus">
      <span class="online">■ JACKED IN</span>
      <span>CYCLE: 14</span>
    </div>
  </div>

  <!-- ── MAIN SHELL ── -->
  <div id="gmShell">
    <div id="gmColumns">

      <!-- LEFT SIDEBAR -->
      <div id="gmLeft">
        <div class="gm-panel">
          <div class="gm-panel-title">_user</div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">handle</span>
            <span class="gm-stat-value highlight">COWBOY</span>
          </div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">rep</span>
            <span class="gm-stat-value">1</span>
          </div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">credits</span>
            <span class="gm-stat-value">¥ 1,250</span>
          </div>
        </div>

        <div class="gm-panel">
          <div class="gm-panel-title">_stats</div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">int</span>
            <span class="gm-stat-value">6</span>
          </div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">ref</span>
            <span class="gm-stat-value">7</span>
          </div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">tech</span>
            <span class="gm-stat-value">8</span>
          </div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">cool</span>
            <span class="gm-stat-value">5</span>
          </div>
        </div>

        <div class="gm-panel">
          <div class="gm-panel-title">_deck</div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">model</span>
            <span class="gm-stat-value">KX1</span>
          </div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">speed</span>
            <span class="gm-stat-value">8</span>
          </div>
          <div class="gm-stat-row">
            <span class="gm-stat-label">trace</span>
            <span class="gm-stat-value">15%</span>
            <div class="gm-meter"><div class="gm-meter-fill orange" style="width:15%"></div></div>
          </div>
        </div>

        <div class="gm-panel">
          <div class="gm-panel-title">_inventory</div>
          <div class="gm-inv-item">1D10 key</div>
          <div class="gm-inv-item">neural interface</div>
          <div class="gm-inv-item">datajack</div>
          <div class="gm-inv-item">credit chip</div>
          <div class="gm-inv-item">black icer v2.1</div>
          <div class="gm-inv-item">monowire</div>
        </div>
      </div>

      <!-- CENTER CONTENT -->
      <div id="gmCenter">
        <div id="gmImageWrap">
          <img id="gmSceneImage" src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=70" alt="Cyberpunk cityscape">
          <div id="gmImageOverlay"></div>
          <div id="gmLocationTag">chatterbox bar, chiba city</div>
          <div id="gmTimeTag">22:47</div>
        </div>

        <div id="gmSceneText">
          <p>The air reeks of ozone, cheap synthwhiskey, and machine oil. Corporate towers grind through the low clouds outside. Inside, the chatter is a wall of sound — punks, runners, data thieves.</p>
          <p>You're in the back booth, jacked into the local net. The connection is warm and stable. Familiar.</p>
          <p>A bartender with mirrored lenses slides a glass your way.</p>
          <p class="dialogue">"You look like you need a ride," he says.</p>
          <p class="dim">What do you do?</p>
        </div>
      </div>

      <!-- RIGHT SIDEBAR -->
      <div id="gmRight">
        <div class="gm-panel">
          <div class="gm-panel-title">_actions</div>
        </div>
        <div class="gm-action">
          <span class="gm-action-icon">▸</span>
          <span class="gm-action-text">Talk to bartender</span>
        </div>
        <div class="gm-action">
          <span class="gm-action-icon">▸</span>
          <span class="gm-action-text">Check the net</span>
        </div>
        <div class="gm-action">
          <span class="gm-action-icon">▸</span>
          <span class="gm-action-text">Scan the room</span>
        </div>
        <div class="gm-action">
          <span class="gm-action-icon">▸</span>
          <span class="gm-action-text">Access terminal</span>
        </div>
        <div class="gm-action disabled">
          <span class="gm-action-icon">▸</span>
          <span class="gm-action-text">Leave the bar</span>
        </div>

        <div class="gm-notes">
          <div class="gm-notes-title">_notes</div>
          <div>Find work.</div>
          <div>Pay rent.</div>
          <div>Stay invisible.</div>
        </div>
      </div>

    </div>

    <!-- CONSOLE LOG -->
    <div id="gmConsole">
      <div><span class="log-time">[22:47:10]</span> connected to chatterbox netnode</div>
      <div><span class="log-time">[22:47:11]</span> <span class="log-sys">motd: "the city is a system. know the system."</span></div>
      <div><span class="log-time">[22:47:12]</span> newsfeed: santo domingo dock strike enters day 3</div>
      <div><span class="log-time">[22:47:14]</span> <span class="log-warn">1 new message in your mail.</span></div>
    </div>
  </div>

  <!-- FOOTER -->
  <div id="gmFooter">
    <span>[F1] HELP</span>
    <span>[F2] SAVE</span>
    <span>[F3] LOAD</span>
    <span>TIME: 22:47</span>
  </div>

</div>