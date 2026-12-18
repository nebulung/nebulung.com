---
layout: page
title: "Crash Override 1995"
permalink: /games/crash-override-1995/
description: "Hacker Game"
---

<style>
#coWrap * { box-sizing: border-box; }

#coWrap {
  max-width: 570px;
  width: 100%;
  font-family: 'pixelmix', 'Courier New', monospace;
  font-size: 8px;
}

/* ── TOOLBAR WITH XM PLAYER ── */
#coToolbar {
  background: #0a121790;
  border: 1px solid #17252d;
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  padding: 5px 10px;
  display: flex;
  align-items: center;
  gap: 6px;
}

#coToolbarTitle {
  color: #3B596D;
  font-size: 8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  flex-shrink: 0;
}

#coSpacer { flex: 1; }

#coTime {
  color: #2a3a3a;
  font-size: 8px;
  white-space: nowrap;
  flex-shrink: 0;
  min-width: 55px;
}

#coControls {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.co-tbtn {
  background: none;
  border: none;
  width: 20px;
  height: 18px;
  border-radius: 3px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.co-tbtn:hover .co-tri-right { border-left-color: #507A95; }
.co-tbtn:hover .co-tri-left { border-right-color: #507A95; }
.co-tbtn:hover .co-tri-play { border-left-color: #507A95; }
.co-tbtn:hover .co-tbar { background: #507A95; }
.co-tbtn:hover .co-pause-bar { background: #507A95; }

#coPlayBtn { width: 22px; }

.co-tri-right {
  width: 0; height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 6px solid #3B596D;
  transition: border-left-color 0.15s;
}

.co-tri-left {
  width: 0; height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-right: 6px solid #3B596D;
  transition: border-right-color 0.15s;
}

.co-tbar {
  width: 2px; height: 8px;
  background: #3B596D;
  border-radius: 1px;
  transition: background 0.15s;
}

.co-tri-play {
  width: 0; height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left: 7px solid #3B596D;
  transition: border-left-color 0.15s;
}

.co-pause-bar {
  width: 2px;
  height: 8px;
  background: #4a724e;
  border-radius: 1px;
  transition: background 0.15s;
}

#coVolSlider {
  -webkit-appearance: none;
  appearance: none;
  width: 32px;
  height: 3px;
  background: #17252d;
  border-radius: 2px;
  outline: none;
  cursor: pointer;
  flex-shrink: 0;
}

#coVolSlider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 6px; height: 9px;
  background: #3B596D;
  border-radius: 2px;
  cursor: pointer;
}

#coVolSlider::-moz-range-thumb {
  width: 6px; height: 9px;
  background: #3B596D;
  border-radius: 2px;
  border: none;
  cursor: pointer;
}

/* ── GAME SHELL ── */
#coShell {
  background-color: #0E1A22;
  border: 1px solid #17252d;
  border-radius: 0 0 6px 6px;
  opacity: 0.8;
  box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);
  color: #426446;
  max-width: 570px;
  overflow: hidden;
  font-size: 8px;
  height: 340px;
  display: flex;
  flex-direction: column;
}

#coColumns {
  display: flex;
  flex-direction: row;
  flex: 1;
  min-height: 0;
}

#coLeft {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #0D1821;
}

#coRight {
  width: 190px;
  flex-shrink: 0;
  position: relative;
  border-left: 1px solid #17252d;
  overflow: hidden;
  background: #080e13;
}

#coSceneImage {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
  border: none !important;
  border-radius: 0 !important;
}

#coImagePlaceholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  font-size: 8px;
  line-height: 1.6;
  color: #1e2e38;
  text-align: center;
  background: #080e13;
}

/* Scene label area with stats toggle */
#coSceneLabelArea {
  background: #0a121740;
  padding: 8px 10px 0;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
#coSceneLabel {
  font-size: 8px;
  color: #3B596D;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.stats-toggle {
  background: none;
  border: none;
  color: #3B596D;
  font-family: 'pixelmix', 'Courier New', monospace;
  font-size: 8px;
  cursor: pointer;
  padding: 0;
}
.stats-toggle:hover {
  color: #507A95;
  text-decoration: underline;
}

/* Stats panel */
#coStatsPanel {
  background: #0a1217;
  border: 1px solid #17252d;
  border-radius: 3px;
  padding: 6px 10px;
  margin: 4px 10px 0 10px;
  font-size: 8px;
  font-family: 'pixelmix', 'Courier New', monospace;
  color: #3B596D;
  line-height: 1.6;
  display: none;
}
#coStatsPanel.visible {
  display: block;
}
.stats-row {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.stats-item {
  flex: 1;
  white-space: nowrap;
}
.meter {
  display: inline-block;
  width: 50px;
  height: 4px;
  background: #17252d;
  border-radius: 2px;
  overflow: hidden;
  vertical-align: middle;
  margin-left: 4px;
}
.meter-fill {
  height: 100%;
  width: 0%;
  background: #3B596D;
  border-radius: 2px;
}

/* ── SCROLLABLE TEXT ── */
#coSceneText {
  background: #0a121740;
  padding: 8px 10px 6px 10px;
  font-size: 8px;
  line-height: 1.7;
  color: #426446;
  flex: 1;
  overflow-y: auto;
  border-bottom: 1px solid #17252d;
  scrollbar-width: thin;
  scrollbar-color: #17252d #0a1217;
}

#coSceneText::-webkit-scrollbar { width: 4px; }
#coSceneText::-webkit-scrollbar-track { background: #0a1217; }
#coSceneText::-webkit-scrollbar-thumb { background: #17252d; border-radius: 2px; }
#coSceneText::-webkit-scrollbar-thumb:hover { background: #3B596D; }

#coSceneText p { margin: 0 0 6px 0; }
#coSceneText .dim { color: #3a5050; }
#coSceneText .accent { color: #507A95; }
#coSceneText .sys { color: #4a724e; }

/* IRC-style message formatting */
.irc-line {
  display: flex;
  gap: 8px;
  margin-bottom: 4px;
}
.irc-nick {
  flex-shrink: 0;
  color: #a0a0a0;
}
.irc-nick::before {
  content: "<";
}
.irc-nick::after {
  content: ">";
}
.irc-nick[data-handle="PHANTOM"] { color: #467086; }
.irc-nick[data-handle="GL1TCH"] { color: #7B5D56; }
.irc-nick[data-handle="RAZOR"] { color: #4a724e; }
.irc-nick[data-handle="COLD_BOOT"] { color: #66767f; }
.irc-nick[data-handle="YOU"] { color: #507A95; }

.irc-message {
  flex: 1;
  color: #66767f;
}

/* ── CHOICES ── */
#coChoices {
  padding: 8px 10px 10px 10px;
  flex-shrink: 0;
}

.co-choice {
  padding: 5px 8px;
  margin-bottom: 4px;
  border: 1px solid #17252d;
  border-radius: 3px;
  background: #0a121740;
  color: #507A95;
  font-family: 'pixelmix', 'Courier New', monospace;
  font-size: 8px;
  line-height: 1.6;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}

.co-choice:hover {
  border-color: #3B596D;
  background: #0e1920;
}

.co-choice-letter {
  color: #3B596D;
  margin-right: 4px;
}

/* ── HANDLE INPUT ── */
#coHandleWrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

#coHandleInput {
  background: #0a1217;
  border: 1px solid #17252d;
  font-family: 'pixelmix', 'Courier New', monospace;
  font-size: 8px;
  color: #6e9e7a;
  padding: 5px 8px;
  border-radius: 3px;
  outline: none;
  width: 100%;
}

#coHandleInput:focus { border-color: #3B596D; }

#coHandleSubmit {
  background: #0a121740;
  border: 1px solid #17252d;
  font-family: 'pixelmix', 'Courier New', monospace;
  font-size: 8px;
  color: #507A95;
  padding: 5px 8px;
  border-radius: 3px;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}

#coHandleSubmit:hover {
  border-color: #3B596D;
  background: #0e1920;
}

#coHandleError {
  color: #6b3a3a;
  font-size: 8px;
  display: none;
}
</style>

<div id="coWrap">
  <div id="coToolbar">
    <span id="coToolbarTitle">crash override // 1995</span>
    <div id="coSpacer"></div>
    <span id="coTime">0:00 / 0:00</span>
    <div id="coControls">
      <button class="co-tbtn" id="coPrevBtn" title="Previous track"><span class="co-tbar"></span><span class="co-tri-left"></span></button>
      <button class="co-tbtn" id="coPlayBtn" title="Play/Pause"><span class="co-tri-play"></span></button>
      <button class="co-tbtn" id="coNextBtn" title="Next track"><span class="co-tri-right"></span><span class="co-tbar"></span></button>
    </div>
    <input type="range" id="coVolSlider" min="0" max="100" value="20" title="Volume">
  </div>
  <div id="coShell">
    <div id="coColumns">
      <div id="coLeft">
        <div id="coSceneLabelArea">
          <span id="coSceneLabel"></span>
          <button id="coStatsToggle" class="stats-toggle">[STATS]</button>
        </div>
        <div id="coStatsPanel">
          <div class="stats-row">
            <span class="stats-item">REPUTATION: <span id="coStatReputation">—</span></span>
            <span class="stats-item">MOM: <span id="coStatMom">0%</span>
              <div class="meter"><div class="meter-fill" id="coMomMeter"></div></div>
            </span>
          </div>
          <div class="stats-row">
            <span class="stats-item">ENDINGS: <span id="coStatEndings">0/6</span></span>
            <span class="stats-item">NOTEBOOK: <span id="coStatNotebook">✗</span></span>
          </div>
          <div class="stats-row">
            <span class="stats-item">HANDLE: <span id="coStatHandle">—</span></span>
          </div>
        </div>
        <div id="coSceneText"></div>
        <div id="coChoices"></div>
      </div>
      <div id="coRight">
        <div id="coImagePlaceholder"></div>
      </div>
    </div>
  </div>
</div>

<script src="/filez/xm.js"></script>
<script src="/filez/scenes.js"></script>
<script src="/filez/game.js"></script>