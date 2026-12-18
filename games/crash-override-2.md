---
layout: page
title: "Crash Override 2"
permalink: /games/crash-override-2/
description: "#gm2 * { box-sizing: border-box; } /* ── TOOLBAR ── */ #gm2Toolbar { background: #0c0a14; border: 1px solid #1a1528; border-bottom: none;"
---

<div id="gm2" style="max-width:570px;width:100%;font-family:'pixelmix','Courier New',monospace;font-size:8px;">

  <style>
    #gm2 * { box-sizing: border-box; }

    /* ── TOOLBAR ── */
    #gm2Toolbar {
      background: #0c0a14;
      border: 1px solid #1a1528;
      border-bottom: none;
      border-radius: 6px 6px 0 0;
      padding: 6px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    #gm2TitleBlock {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }

    #gm2Title {
      color: #9b59b6;
      font-size: 10px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      font-weight: normal;
    }

    #gm2TitleSub {
      color: #3a2a4a;
      font-size: 8px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    #gm2ToolbarActions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .gm2-toolbar-btn {
      color: #3a2a4a;
      font-size: 8px;
      font-family: 'pixelmix','Courier New',monospace;
      cursor: pointer;
      transition: color 0.15s;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }

    .gm2-toolbar-btn:hover { color: #9b59b6; }

    .gm2-toolbar-icon { font-size: 10px; }

    #gm2Connection {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #2a4a3a;
      font-size: 8px;
    }

    #gm2Connection .bars {
      display: flex;
      gap: 1px;
      align-items: flex-end;
    }

    #gm2Connection .bar {
      width: 3px;
      background: #4a724e;
      border-radius: 1px;
    }

    /* ── MAIN SHELL ── */
    #gm2Shell {
      background: #0a0812;
      border: 1px solid #1a1528;
      border-top: none;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 440px;
    }

    /* ── THREE COLUMNS ── */
    #gm2Columns {
      display: flex;
      flex: 1;
      min-height: 0;
    }

    /* ── LEFT SIDEBAR ── */
    #gm2Left {
      width: 115px;
      flex-shrink: 0;
      border-right: 1px solid #1a1528;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #1a1528 #0a0812;
    }

    #gm2Left::-webkit-scrollbar { width: 3px; }
    #gm2Left::-webkit-scrollbar-track { background: #0a0812; }
    #gm2Left::-webkit-scrollbar-thumb { background: #1a1528; border-radius: 2px; }

    .gm2-panel {
      padding: 8px;
      border-bottom: 1px solid #1a1528;
    }

    .gm2-panel-title {
      color: #c0392b;
      font-size: 8px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 6px;
    }

    .gm2-stat-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 3px;
    }

    .gm2-stat-label { color: #4a3a5a; }
    .gm2-stat-value { color: #8a7a9a; }

    /* Inventory items with color block icons */
    .gm2-inv-item {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 0;
      border-bottom: 1px solid #0e0c18;
    }

    .gm2-inv-icon {
      width: 20px;
      height: 16px;
      border-radius: 2px;
      border: 1px solid #1a1528;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8px;
    }

    .gm2-inv-icon.cyan { background: #1a3a4a; color: #5bc0de; }
    .gm2-inv-icon.orange { background: #3a2a1a; color: #c0813a; }
    .gm2-inv-icon.green { background: #1a2a1a; color: #4a724e; }
    .gm2-inv-icon.purple { background: #2a1a3a; color: #9b59b6; }

    .gm2-inv-info {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .gm2-inv-name {
      color: #8a7a9a;
      font-size: 8px;
    }

    .gm2-inv-desc {
      color: #3a2a4a;
      font-size: 8px;
    }

    .gm2-inv-empty {
      padding: 4px 0;
      color: #1a1528;
      border-bottom: 1px solid #0e0c18;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .gm2-inv-empty-slot {
      width: 20px;
      height: 16px;
      border-radius: 2px;
      border: 1px dashed #1a1528;
      flex-shrink: 0;
    }

    /* ── CENTER CONTENT ── */
    #gm2Center {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    #gm2ImageWrap {
      position: relative;
      height: 160px;
      overflow: hidden;
      border-bottom: 1px solid #1a1528;
      background: #080612;
    }

    #gm2SceneImage {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
    }

    #gm2ImageOverlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 40px;
      background: linear-gradient(transparent, #0a0812);
    }

    #gm2SceneText {
      padding: 8px 10px;
      font-size: 8px;
      line-height: 1.8;
      color: #6a5a7a;
      flex: 1;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #1a1528 #0a0812;
    }

    #gm2SceneText::-webkit-scrollbar { width: 4px; }
    #gm2SceneText::-webkit-scrollbar-track { background: #0a0812; }
    #gm2SceneText::-webkit-scrollbar-thumb { background: #1a1528; border-radius: 2px; }
    #gm2SceneText::-webkit-scrollbar-thumb:hover { background: #3a2a4a; }

    #gm2SceneText p { margin: 0 0 6px 0; }
    #gm2SceneText .dim { color: #2a1a3a; }
    #gm2SceneText .neon { color: #5bc0de; }
    #gm2SceneText .dialogue { color: #c0813a; }
    #gm2SceneText .sys { color: #4a724e; }

    /* Input prompt */
    #gm2Prompt {
      padding: 6px 10px;
      border-top: 1px solid #1a1528;
      display: flex;
      align-items: center;
      color: #5bc0de;
      font-size: 8px;
    }

    #gm2Prompt .caret {
      display: inline-block;
      width: 6px;
      height: 10px;
      background: #5bc0de;
      margin-left: 4px;
      animation: gm2blink 1s step-end infinite;
    }

    @keyframes gm2blink {
      50% { opacity: 0; }
    }

    /* ── RIGHT SIDEBAR ── */
    #gm2Right {
      width: 125px;
      flex-shrink: 0;
      border-left: 1px solid #1a1528;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #1a1528 #0a0812;
    }

    #gm2Right::-webkit-scrollbar { width: 3px; }
    #gm2Right::-webkit-scrollbar-track { background: #0a0812; }
    #gm2Right::-webkit-scrollbar-thumb { background: #1a1528; border-radius: 2px; }

    .gm2-action {
      padding: 6px 8px;
      margin: 3px 6px;
      color: #5bc0de;
      font-size: 8px;
      border: 1px solid #1a2a3a;
      border-radius: 3px;
      cursor: pointer;
      transition: border-color 0.15s, background 0.15s, color 0.15s;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .gm2-action:hover {
      border-color: #5bc0de;
      background: #1a2a3a40;
      color: #8adaef;
    }

    .gm2-action-icon {
      flex-shrink: 0;
      font-size: 9px;
    }

    /* Hints panel */
    .gm2-hints {
      padding: 8px;
      margin-top: auto;
      border-top: 1px solid #1a1528;
    }

    .gm2-hints-title {
      color: #c0392b;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 6px;
      font-size: 8px;
    }

    .gm2-hints p {
      color: #3a2a4a;
      margin: 0 0 4px 0;
      line-height: 1.6;
    }

    .gm2-hints .warn { color: #c0392b; }

    .gm2-hints .italic {
      color: #4a3a5a;
      font-style: italic;
    }

    .gm2-map-btn {
      margin-top: 8px;
      padding: 5px 8px;
      border: 1px solid #1a1528;
      border-radius: 3px;
      color: #5bc0de;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: border-color 0.15s;
    }

    .gm2-map-btn:hover { border-color: #5bc0de; }

    /* ── FOOTER ── */
    #gm2Footer {
      background: #0c0a14;
      border: 1px solid #1a1528;
      border-top: none;
      border-radius: 0 0 6px 6px;
      padding: 5px 10px;
      display: flex;
      justify-content: space-between;
      color: #2a1a3a;
      font-size: 8px;
    }

    #gm2Footer .location { color: #4a3a5a; }
    #gm2Footer .time { color: #3a2a4a; }
  </style>

  <!-- ── TOOLBAR ── -->
  <div id="gm2Toolbar">
    <div id="gm2TitleBlock">
      <span id="gm2Title">crash override</span>
      <span id="gm2TitleSub">a choose your own adventure in the hackers universe</span>
    </div>
    <div id="gm2ToolbarActions">
      <div class="gm2-toolbar-btn"><span class="gm2-toolbar-icon">&#9776;</span><span>menu</span></div>
    </div>
  </div>

  <!-- ── MAIN SHELL ── -->
  <div id="gm2Shell">
    <div id="gm2Columns">

      <!-- LEFT SIDEBAR -->
      <div id="gm2Left">
        <div class="gm2-panel">
          <div class="gm2-panel-title">status</div>
          <div class="gm2-stat-row">
            <span class="gm2-stat-label">handle</span>
            <span class="gm2-stat-value">GUEST</span>
          </div>
          <div class="gm2-stat-row">
            <span class="gm2-stat-label">reputation</span>
            <span class="gm2-stat-value">0</span>
          </div>
          <div class="gm2-stat-row">
            <span class="gm2-stat-label">credits</span>
            <span class="gm2-stat-value">₵50</span>
          </div>
          <div class="gm2-stat-row">
            <span class="gm2-stat-label">access</span>
            <span class="gm2-stat-value">GUEST</span>
          </div>
        </div>

        <div class="gm2-panel">
          <div class="gm2-panel-title">inventory</div>
          <div class="gm2-inv-item">
            <div class="gm2-inv-icon cyan">&#9632;</div>
            <div class="gm2-inv-info">
              <span class="gm2-inv-name">data slate</span>
              <span class="gm2-inv-desc">Multipurpose notebook.</span>
            </div>
          </div>
          <div class="gm2-inv-item">
            <div class="gm2-inv-icon orange">&#9632;</div>
            <div class="gm2-inv-info">
              <span class="gm2-inv-name">phone card</span>
              <span class="gm2-inv-desc">10 units left.</span>
            </div>
          </div>
          <div class="gm2-inv-item">
            <div class="gm2-inv-icon green">&#9632;</div>
            <div class="gm2-inv-info">
              <span class="gm2-inv-name">mini mod</span>
              <span class="gm2-inv-desc">Toy or tool?</span>
            </div>
          </div>
          <div class="gm2-inv-empty">
            <div class="gm2-inv-empty-slot"></div>
            <span>[ empty slot ]</span>
          </div>
          <div class="gm2-inv-empty">
            <div class="gm2-inv-empty-slot"></div>
            <span>[ empty slot ]</span>
          </div>
        </div>
      </div>

      <!-- CENTER CONTENT -->
      <div id="gm2Center">
        <div id="gm2ImageWrap">
          <img id="gm2SceneImage" src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=70" alt="Cyberdelia interior">
          <div id="gm2ImageOverlay"></div>
        </div>

        <div id="gm2SceneText">
          <p>You slip into Cyberdelia, the usual hum of voices and modems wrapping around you like a warm signal.</p>
          <p>The booth is yours. The city glows beyond the window.</p>
          <p>Rain streaks the glass. Neon bleeds.</p>
          <p class="dialogue">"What are you looking to do?"</p>
        </div>

        <div id="gm2Prompt">
          <span>&gt;</span>
          <span class="caret"></span>
        </div>
      </div>

      <!-- RIGHT SIDEBAR -->
      <div id="gm2Right">
        <div class="gm2-panel">
          <div class="gm2-panel-title" style="color:#5bc0de;">available actions</div>
        </div>
        <div class="gm2-action">
          <span class="gm2-action-icon">&#9655;</span>
          <span>Talk to someone</span>
        </div>
        <div class="gm2-action">
          <span class="gm2-action-icon">&#9655;</span>
          <span>Access the net</span>
        </div>
        <div class="gm2-action">
          <span class="gm2-action-icon">&#9655;</span>
          <span>Search the booth</span>
        </div>
        <div class="gm2-action">
          <span class="gm2-action-icon">&#9655;</span>
          <span>Order a drink</span>
        </div>
        <div class="gm2-action">
          <span class="gm2-action-icon">&#9655;</span>
          <span>Leave Cyberdelia</span>
        </div>

        <div class="gm2-hints">
          <div class="gm2-hints-title">hints</div>
          <p>Actions marked with a <span class="warn">&#9888;</span> may affect your reputation.</p>
          <p>Explore, experiment, and trust no one.</p>
          <p class="italic">Information wants to be free.</p>
          <div class="gm2-map-btn">
            <span>&#9641;</span>
            <span>view map</span>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- FOOTER -->
  <div id="gm2Footer">
    <span class="location">location: cyberdelia</span>
    <span class="time">time: 22:47</span>
    <span class="time">play time: 00:13:37</span>
  </div>

</div>