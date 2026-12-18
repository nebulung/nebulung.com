---
layout: page
title: "Neuromesh 2"
permalink: /games/neuromesh-2/
description: "#gx * { box-sizing: border-box; } /* ── TOOLBAR ── */ #gx .gx-toolbar { background: #0a0812; border: 1px solid #1a1528; border-bottom: none;"
---

<div id="gx" style="max-width:570px;width:100%;font-family:'pixelmix','Courier New',monospace;font-size:8px;">

  <style>
    #gx * { box-sizing: border-box; }

    /* ── TOOLBAR ── */
    #gx .gx-toolbar {
      background: #0a0812;
      border: 1px solid #1a1528;
      border-bottom: none;
      border-radius: 6px 6px 0 0;
      padding: 5px 10px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    #gx .gx-title {
      color: #8b6aae;
      font-size: 8px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
    }

    #gx .gx-spacer { flex: 1; }

    #gx .gx-time {
      color: #2a2035;
      font-size: 8px;
      white-space: nowrap;
      flex-shrink: 0;
      min-width: 55px;
    }

    #gx .gx-controls {
      display: flex;
      align-items: center;
      gap: 3px;
      flex-shrink: 0;
    }

    #gx .gx-tbtn {
      background: none;
      border: 1px solid #1a1528;
      width: 20px;
      height: 18px;
      border-radius: 3px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      gap: 1px;
      transition: border-color 0.15s;
    }

    #gx .gx-tbtn:hover { border-color: #8b6aae; }
    #gx .gx-tbtn:hover .gx-tri { border-left-color: #a87fd4; }
    #gx .gx-tbtn:hover .gx-tri-l { border-right-color: #a87fd4; }
    #gx .gx-tbtn:hover .gx-tbar { background: #a87fd4; }

    #gx .gx-play { width: 22px; }

    #gx .gx-tri {
      width: 0; height: 0;
      border-top: 4px solid transparent;
      border-bottom: 4px solid transparent;
      border-left: 6px solid #3a2a4a;
      transition: border-left-color 0.15s;
    }

    #gx .gx-tri-l {
      width: 0; height: 0;
      border-top: 4px solid transparent;
      border-bottom: 4px solid transparent;
      border-right: 6px solid #3a2a4a;
      transition: border-right-color 0.15s;
    }

    #gx .gx-tri-play {
      width: 0; height: 0;
      border-top: 5px solid transparent;
      border-bottom: 5px solid transparent;
      border-left: 7px solid #3a2a4a;
      transition: border-left-color 0.15s;
    }

    #gx .gx-tbtn:hover .gx-tri-play { border-left-color: #a87fd4; }

    #gx .gx-tbar {
      width: 2px; height: 8px;
      background: #3a2a4a;
      border-radius: 1px;
      transition: background 0.15s;
    }

    #gx .gx-vol {
      -webkit-appearance: none;
      appearance: none;
      width: 32px;
      height: 3px;
      background: #1a1528;
      border-radius: 2px;
      outline: none;
      cursor: pointer;
      flex-shrink: 0;
    }

    #gx .gx-vol::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 6px; height: 9px;
      background: #3a2a4a;
      border-radius: 2px;
      cursor: pointer;
    }

    #gx .gx-vol::-moz-range-thumb {
      width: 6px; height: 9px;
      background: #3a2a4a;
      border-radius: 2px;
      border: none;
      cursor: pointer;
    }

    /* ── SHELL ── */
    #gx .gx-shell {
      background: #0a0812;
      border: 1px solid #1a1528;
      border-top: none;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 420px;
    }

    /* ── GRID ── */
    #gx .gx-grid {
      display: grid;
      grid-template-columns: 95px 1fr 110px;
      flex: 1;
      min-height: 0;
    }

    /* ── PANELS ── */
    #gx .gx-col {
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #1a1528 #0a0812;
    }

    #gx .gx-col::-webkit-scrollbar { width: 3px; }
    #gx .gx-col::-webkit-scrollbar-track { background: #0a0812; }
    #gx .gx-col::-webkit-scrollbar-thumb { background: #1a1528; border-radius: 2px; }

    #gx .gx-col-left { border-right: 1px solid #1a1528; }
    #gx .gx-col-right { border-left: 1px solid #1a1528; }

    #gx .gx-section {
      padding: 8px;
      border-bottom: 1px solid #1a1528;
    }

    #gx .gx-section:last-child { border-bottom: none; }

    #gx .gx-label {
      color: #8b6aae;
      font-size: 8px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 6px;
    }

    /* ── LEFT: STATS ── */
    #gx .gx-stat {
      display: flex;
      justify-content: space-between;
      margin-bottom: 3px;
    }

    #gx .gx-stat-k { color: #3a2a4a; }
    #gx .gx-stat-v { color: #6a5a7a; }
    #gx .gx-stat-v.hi { color: #8b6aae; }

    /* Meters */
    #gx .gx-meter {
      display: inline-block;
      width: 36px;
      height: 3px;
      background: #1a1528;
      border-radius: 2px;
      overflow: hidden;
      vertical-align: middle;
      margin-left: 3px;
    }

    #gx .gx-meter-fill {
      height: 100%;
      border-radius: 2px;
    }

    #gx .gx-meter-fill.purple { background: #8b6aae; }
    #gx .gx-meter-fill.green { background: #4a724e; }
    #gx .gx-meter-fill.orange { background: #7B5D56; }

    /* ── LEFT: INVENTORY ── */
    #gx .gx-inv {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 4px 0;
      border-bottom: 1px solid #100e18;
      color: #6a5a7a;
      font-size: 8px;
    }

    #gx .gx-inv:last-child { border-bottom: none; }

    #gx .gx-inv-dot {
      width: 4px;
      height: 4px;
      border-radius: 1px;
      flex-shrink: 0;
    }

    #gx .gx-inv-dot.cyan { background: #467086; }
    #gx .gx-inv-dot.violet { background: #8b6aae; }
    #gx .gx-inv-dot.green { background: #4a724e; }
    #gx .gx-inv-dot.orange { background: #7B5D56; }

    #gx .gx-inv-empty {
      padding: 4px 0;
      color: #1a1528;
      font-size: 8px;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    #gx .gx-inv-empty-dot {
      width: 4px;
      height: 4px;
      border: 1px solid #1a1528;
      border-radius: 1px;
      flex-shrink: 0;
    }

    /* ── CENTER: IMAGE ── */
    #gx .gx-image {
      position: relative;
      height: 150px;
      overflow: hidden;
      border-bottom: 1px solid #1a1528;
      background:
        linear-gradient(rgba(10,8,18,.4), rgba(10,8,18,.4)),
        radial-gradient(circle at top right, rgba(139,106,174,.2), transparent 40%),
        radial-gradient(circle at bottom left, rgba(70,112,134,.15), transparent 40%),
        #0e0c16;
    }

    #gx .gx-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    #gx .gx-image-fade {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 35px;
      background: linear-gradient(transparent, #0a0812);
    }

    #gx .gx-image-loc {
      position: absolute;
      top: 6px;
      left: 8px;
      color: #8b6aae;
      font-size: 8px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      background: #0a0812cc;
      padding: 2px 6px;
      border-radius: 2px;
    }

    #gx .gx-image-time {
      position: absolute;
      top: 6px;
      right: 8px;
      color: #2a2035;
      font-size: 8px;
      background: #0a0812cc;
      padding: 2px 6px;
      border-radius: 2px;
    }

    /* ── CENTER: TEXT ── */
    #gx .gx-text {
      padding: 8px 10px;
      font-size: 8px;
      line-height: 1.8;
      color: #6a5a7a;
      flex: 1;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #1a1528 #0a0812;
    }

    #gx .gx-text::-webkit-scrollbar { width: 4px; }
    #gx .gx-text::-webkit-scrollbar-track { background: #0a0812; }
    #gx .gx-text::-webkit-scrollbar-thumb { background: #1a1528; border-radius: 2px; }
    #gx .gx-text::-webkit-scrollbar-thumb:hover { background: #3a2a4a; }

    #gx .gx-text p { margin: 0 0 6px 0; }
    #gx .gx-text .dim { color: #2a2035; }
    #gx .gx-text .accent { color: #8b6aae; }
    #gx .gx-text .neon { color: #467086; }
    #gx .gx-text .dialogue { color: #7B5D56; }
    #gx .gx-text .sys { color: #4a724e; }

    /* ── RIGHT: ACTIONS ── */
    #gx .gx-action {
      padding: 5px 8px;
      margin: 0 6px 4px 6px;
      border: 1px solid #1a1528;
      border-radius: 3px;
      color: #6a5a7a;
      font-family: 'pixelmix','Courier New',monospace;
      font-size: 8px;
      cursor: pointer;
      transition: border-color 0.15s, background 0.15s, color 0.15s;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    #gx .gx-action:first-child { margin-top: 6px; }

    #gx .gx-action:hover {
      border-color: #8b6aae;
      background: #1a152840;
      color: #a87fd4;
    }

    #gx .gx-action-icon {
      color: #3a2a4a;
      flex-shrink: 0;
      transition: color 0.15s;
    }

    #gx .gx-action:hover .gx-action-icon { color: #8b6aae; }

    #gx .gx-action.disabled {
      color: #1a1528;
      cursor: default;
      pointer-events: none;
    }

    #gx .gx-action.disabled .gx-action-icon { color: #1a1528; }

    /* ── RIGHT: NOTES ── */
    #gx .gx-notes {
      padding: 8px;
      margin-top: auto;
      border-top: 1px solid #1a1528;
    }

    #gx .gx-notes p {
      color: #2a2035;
      margin: 0 0 3px 0;
      line-height: 1.6;
      font-size: 8px;
    }

    #gx .gx-notes .italic { color: #3a2a4a; }

    /* ── FOOTER ── */
    #gx .gx-footer {
      background: #0a0812;
      border: 1px solid #1a1528;
      border-top: none;
      border-radius: 0 0 6px 6px;
      padding: 4px 10px;
      display: flex;
      justify-content: space-between;
      color: #2a2035;
      font-size: 8px;
    }
  </style>

   <div class="gx-toolbar">
    <span class="gx-title">neuromesh // v0.1</span>
    <div class="gx-spacer"></div>
    <span class="gx-time">0:00 / 0:00</span>
    <div class="gx-controls">
      <button class="gx-tbtn"><span class="gx-tbar"></span><span class="gx-tri-l"></span></button>
      <button class="gx-tbtn gx-play"><span class="gx-tri-play"></span></button>
      <button class="gx-tbtn"><span class="gx-tri"></span><span class="gx-tbar"></span></button>
    </div>
    <input type="range" class="gx-vol" min="0" max="100" value="40">
  </div>

   <div class="gx-shell">
    <div class="gx-grid">

           <div class="gx-col gx-col-left">
        <div class="gx-section">
          <div class="gx-label">_user</div>
          <div class="gx-stat"><span class="gx-stat-k">handle</span><span class="gx-stat-v hi">COWBOY</span></div>
          <div class="gx-stat"><span class="gx-stat-k">rep</span><span class="gx-stat-v">1</span></div>
          <div class="gx-stat"><span class="gx-stat-k">cred</span><span class="gx-stat-v">¥ 1,250</span></div>
          <div class="gx-stat"><span class="gx-stat-k">access</span><span class="gx-stat-v">GUEST</span></div>
        </div>
        <div class="gx-section">
          <div class="gx-label">_stats</div>
          <div class="gx-stat"><span class="gx-stat-k">tech</span><span class="gx-stat-v">8</span></div>
          <div class="gx-stat"><span class="gx-stat-k">cool</span><span class="gx-stat-v">5</span></div>
          <div class="gx-stat">
            <span class="gx-stat-k">trace</span>
            <span class="gx-stat-v">15%
              <div class="gx-meter"><div class="gx-meter-fill orange" style="width:15%"></div></div>
            </span>
          </div>
        </div>
        <div class="gx-section">
          <div class="gx-label">_gear</div>
          <div class="gx-inv"><span class="gx-inv-dot cyan"></span>datajack</div>
          <div class="gx-inv"><span class="gx-inv-dot violet"></span>icer v2</div>
          <div class="gx-inv"><span class="gx-inv-dot green"></span>keycard</div>
          <div class="gx-inv"><span class="gx-inv-dot orange"></span>monowire</div>
          <div class="gx-inv-empty"><span class="gx-inv-empty-dot"></span>[ empty ]</div>
        </div>
      </div>

           <div class="gx-col">
        <div class="gx-image">
          <div class="gx-image-fade"></div>
          <div class="gx-image-loc">chatterbox bar</div>
          <div class="gx-image-time">22:47</div>
        </div>
        <div class="gx-text">
          <p>The air reeks of ozone and cheap synthwhiskey. Corporate towers grind through the low clouds outside the window. Inside, the chatter is a wall of sound.</p>
          <p>You're in the back booth, jacked into the local net. The connection is warm and stable.</p>
          <p>A bartender with mirrored lenses slides a glass your way.</p>
          <p class="dialogue">"You look like you need a ride," he says.</p>
          <p class="dim">What do you do?</p>
        </div>
      </div>

           <div class="gx-col gx-col-right">
        <div class="gx-section">
          <div class="gx-label">_actions</div>
        </div>
        <div class="gx-action"><span class="gx-action-icon">▷</span>Talk to bartender</div>
        <div class="gx-action"><span class="gx-action-icon">▷</span>Check the net</div>
        <div class="gx-action"><span class="gx-action-icon">▷</span>Scan the room</div>
        <div class="gx-action"><span class="gx-action-icon">▷</span>Access terminal</div>
        <div class="gx-action disabled"><span class="gx-action-icon">▷</span>Leave the bar</div>

        <div class="gx-notes">
          <div class="gx-label">_notes</div>
          <p>Find work.</p>
          <p>Pay rent.</p>
          <p class="italic">Stay invisible.</p>
        </div>
      </div>

    </div>
  </div>

   <div class="gx-footer">
    <span>loc: chatterbox bar</span>
    <span>22:47</span>
    <span>cycle: 14</span>
  </div>

</div>