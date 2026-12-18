<?php
// =====================================================================
// PROXY MODE — called by JS as feeds.php?feed=<encoded_url>
// =====================================================================
if (isset($_GET['feed'])) {
    $url = trim($_GET['feed']);

    // Basic sanity check — must be http/https
    if (!preg_match('#^https?://#i', $url)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid URL']);
        exit;
    }

    $cache_ttl  = 1800; // 30 minutes
    $cache_key  = sys_get_temp_dir() . '/rss_' . md5($url) . '.json';

    // Serve from cache if fresh
    if (file_exists($cache_key) && (time() - filemtime($cache_key)) < $cache_ttl) {
        header('Content-Type: application/json; charset=utf-8');
        header('X-Cache: HIT');
        readfile($cache_key);
        exit;
    }

    // Fetch feed
    $ch = curl_init();
    curl_setopt_array($ch, [
        CURLOPT_URL            => $url,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS      => 5,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_USERAGENT      => 'Mozilla/5.0 (compatible; FeedReader/1.0)',
        CURLOPT_HTTPHEADER     => ['Accept: application/rss+xml, application/xml, text/xml, */*'],
        CURLOPT_SSL_VERIFYPEER => true,
    ]);
    $body = curl_exec($ch);
    $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);

    if ($err || $http_code >= 400 || !$body) {
        // If cache exists but stale, return it anyway rather than error
        if (file_exists($cache_key)) {
            header('Content-Type: application/json; charset=utf-8');
            header('X-Cache: STALE');
            readfile($cache_key);
            exit;
        }
        http_response_code(502);
        echo json_encode(['error' => "Fetch failed: HTTP $http_code $err"]);
        exit;
    }

    // Parse XML
    libxml_use_internal_errors(true);
    $xml = simplexml_load_string($body);
    if (!$xml) {
        http_response_code(502);
        echo json_encode(['error' => 'XML parse error']);
        exit;
    }

    $ns = $xml->getNamespaces(true);

    // Detect RSS vs Atom
    $items = [];
    if (isset($xml->channel)) {
        // RSS 2.0
        foreach ($xml->channel->item as $item) {
            $enclosure = $item->enclosure;
            $audio_url = $enclosure ? (string)$enclosure['url'] : null;

            // Fallback: scan for mp3/m4a in description or content
            if (!$audio_url) {
                $raw = (string)$item->description . (string)$item->children('content', true);
                if (preg_match('#https?://[^\s"\'<>]+\.(mp3|m4a|aac|ogg)(\?[^\s"\'<>]*)?#i', $raw, $m)) {
                    $audio_url = $m[0];
                }
            }

            $link = (string)$item->link;
            if (!$link) $link = (string)$item->guid;

            $items[] = [
                'title'     => trim((string)$item->title),
                'link'      => trim($link),
                'pub'       => (string)$item->pubDate,
                'audio_url' => $audio_url,
            ];
        }
    } else {
        // Atom
        foreach ($xml->entry as $entry) {
            $link = '';
            foreach ($entry->link as $l) {
                $rel = (string)$l['rel'];
                if (!$rel || $rel === 'alternate') {
                    $link = (string)$l['href'];
                    break;
                }
            }
            // Atom podcasts sometimes put audio in <link rel="enclosure">
            $audio_url = null;
            foreach ($entry->link as $l) {
                if ((string)$l['rel'] === 'enclosure') {
                    $audio_url = (string)$l['href'];
                    break;
                }
            }
            $pub = (string)$entry->published ?: (string)$entry->updated;
            $items[] = [
                'title'     => trim((string)$entry->title),
                'link'      => trim($link),
                'pub'       => $pub,
                'audio_url' => $audio_url,
            ];
        }
    }

    $output = json_encode(['items' => $items], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    // Write cache
    file_put_contents($cache_key, $output, LOCK_EX);

    header('Content-Type: application/json; charset=utf-8');
    header('X-Cache: MISS');
    echo $output;
    exit;
}
// =====================================================================
// PAGE MODE — serve the HTML app
// =====================================================================
?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<title>Feeds</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Space+Mono:wght@400;700&display=swap');

  :root {
    --bg:      #0d1318;
    --grid:    #04472f;
    --primary: #00ffa699;
    --dim:     #00ffa670;
    --purple:  #7d72de;
    --blue:    #2c95e7;
    --navy:    #1a4669;
    --green:   #4ae37d;
    --pink:    #d65dd6;
    --orange:  #e49b4e;
  }

  /* Reset */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html {
    font-size: 16px;
    /* Force consistent rendering across Firefox, Safari, Chrome */
    -webkit-text-size-adjust: 100%;
    -moz-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  body {
    font-family: 'Space Mono', 'Courier New', monospace;
    font-size: 1rem;
    line-height: 1.4;
    background: var(--bg);
    color: var(--primary);
    /* Fill full viewport on all browsers */
    min-height: 100vh;
    min-height: 100dvh;
    width: 100%;
    overflow-x: hidden;
  }

  /* Grid background */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(to right,  var(--grid) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
    background-size: 25px 25px;
    opacity: 0.18;
    pointer-events: none;
    z-index: 0;
  }

  /* ---- Layout ---- */
  .app {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 640px;
    /* Center on desktop, full-width on mobile */
    margin-inline: auto;
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
  }

  /* ---- Tab bar ---- */
  .tab-bar {
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    width: 100%;
    background: #0b1014f0;
    border-bottom: 1px solid #13212d;
    /* Firefox-safe fallback (no backdrop-filter) */
  }

  @supports (backdrop-filter: blur(8px)) {
    .tab-bar { backdrop-filter: blur(8px); background: #0b1014cc; }
  }

  .tab {
    flex: 1;
    min-height: 52px;
    padding: 0.75rem 0.5rem;
    font-family: inherit;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--dim);
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    cursor: pointer;
    transition: color 0.15s, border-color 0.15s;
  }

  .tab.active {
    color: var(--blue);
    border-bottom-color: var(--blue);
  }

  /* ---- Panels ---- */
  .panel {
    display: none;
    padding: 1rem;
    flex: 1;
  }
  .panel.active { display: block; }

  .section-header {
    color: var(--purple);
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 1rem;
    padding-top: 0.5rem;
  }

  /* ---- News ---- */
  .feed-block { margin-bottom: 2rem; }

  .feed-label {
    color: var(--blue);
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding-bottom: 0.35rem;
    margin-bottom: 0.25rem;
    border-bottom: 1px dotted var(--grid);
  }

  .news-item {
    display: block;
    color: var(--primary);
    text-decoration: none;
    padding: 0.7rem 0.5rem;
    min-height: 52px;
    border-left: 2px solid transparent;
    font-size: 0.9rem;
    line-height: 1.4;
    transition: color 0.12s, background 0.12s, border-color 0.12s;
  }

  .news-item:hover, .news-item:active {
    color: var(--blue);
    border-left-color: var(--navy);
    background: rgba(32, 99, 151, 0.12);
  }

  .news-item .ts {
    display: block;
    font-size: 0.72rem;
    color: var(--navy);
    margin-top: 0.2rem;
  }

  /* ---- Podcast blocks ---- */
  .pod-block {
    margin-bottom: 1.25rem;
    background: rgba(11, 16, 20, 0.5);
    border: 1px solid #13212d;
    border-radius: 6px;
    overflow: hidden;
  }

  .pod-header {
    padding: 0.65rem 0.75rem;
    background: linear-gradient(to right, rgba(19,33,45,0.6), transparent);
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--pink);
  }

  /* ---- Audio player ---- */
  .player-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    border-top: 1px solid rgba(19,33,45,0.6);
  }

  .player-btn {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    font-size: 13px;
    color: var(--blue);
    background:
      radial-gradient(circle at 30% 30%, rgba(44,149,231,0.25) 0%, transparent 60%),
      linear-gradient(135deg, #1a4669, #112738, #1a4669);
    transition: opacity 0.12s, transform 0.12s;
  }
  .player-btn:active { opacity: 0.65; transform: scale(0.92); }

  .scrubber {
    -webkit-appearance: none;
    appearance: none;
    flex: 1;
    min-width: 0;
    height: 5px;
    background: #13212d;
    border-radius: 3px;
    outline: none;
    cursor: pointer;
  }
  .scrubber::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px; height: 16px;
    border-radius: 50%;
    background: var(--blue);
  }
  .scrubber::-moz-range-thumb {
    width: 16px; height: 16px;
    border-radius: 50%;
    background: var(--blue);
    border: none;
  }

  .time-el {
    flex-shrink: 0;
    min-width: 44px;
    text-align: right;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    color: var(--dim);
  }

  .now-playing {
    padding: 0.35rem 0.75rem;
    font-size: 0.78rem;
    color: var(--green);
    border-top: 1px dotted rgba(19,33,45,0.5);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-height: 1.8rem;
  }

  /* ---- Episode list ---- */
  .ep-list { border-top: 1px solid rgba(19,33,45,0.5); }

  .ep-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.75rem;
    min-height: 52px;
    font-size: 0.875rem;
    color: var(--dim);
    cursor: pointer;
    border-bottom: 1px dotted rgba(19,33,45,0.3);
    transition: color 0.12s, background 0.12s;
    line-height: 1.3;
  }
  .ep-row:last-child { border-bottom: none; }
  .ep-row:hover, .ep-row:active { color: var(--blue); background: rgba(32,99,151,0.12); }
  .ep-row.no-audio { opacity: 0.38; cursor: default; }
  .ep-title { flex: 1; }
  .ep-ts { flex-shrink: 0; font-size: 0.72rem; color: var(--navy); white-space: nowrap; }

  /* ---- States ---- */
  .msg {
    padding: 0.6rem 0.5rem;
    font-size: 0.85rem;
  }
  .msg.loading { color: var(--navy); font-style: italic; animation: pulse 1.4s ease-in-out infinite alternate; }
  .msg.error   { color: var(--orange); }

  .skeleton {
    height: 1em;
    margin: 0.45rem 0;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--bg) 25%, rgba(4,71,47,0.2) 50%, var(--bg) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
  }

  @keyframes pulse   { from { opacity: 0.45; } to { opacity: 1; } }
  @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

  /* ---- Desktop centering ---- */
  @media (min-width: 641px) {
    .app { border-left: 1px solid #13212d; border-right: 1px solid #13212d; }
  }
</style>
</head>
<body>
<div class="app">

  <div class="tab-bar">
    <button class="tab active" data-panel="podcasts">[PODCASTS]</button>
    <button class="tab"        data-panel="news">[NEWS]</button>
  </div>

  <div class="panel active" id="panel-podcasts">
    <div class="section-header">[PODCAST FEEDS]</div>
    <div id="pod-container">
      <div class="msg loading">Loading...</div>
      <div class="skeleton" style="width:78%"></div>
      <div class="skeleton" style="width:62%"></div>
    </div>
  </div>

  <div class="panel" id="panel-news">
    <div class="section-header">[NEWS FEEDS]</div>
    <div id="news-container">
      <div class="msg loading">Loading...</div>
    </div>
  </div>

</div>
<script>
'use strict';

// =====================================================================
// CONFIG — edit feeds here
// =====================================================================
const PODCAST_FEEDS = [
  { id: 'upfirst',     name: 'Up First',        url: 'https://feeds.npr.org/510318/podcast.xml' },
  { id: 'daily',       name: 'The Daily',        url: 'https://feeds.simplecast.com/54nAGcIl' },
  { id: 'bbcglobal',   name: 'BBC Global News',  url: 'https://podcasts.files.bbci.co.uk/p02nq0gn.rss' },
  { id: 'frontburner', name: 'Front Burner',     url: 'https://www.omnycontent.com/d/playlist/aaea4e69-af51-495e-afc9-a9760146922b/5e0c5c5b-b365-4454-8dea-a9ea0143d54e/9a34c84a-c4a2-4dc4-bc7f-a9ea0143d55b/podcast.rss' },
  { id: 'postreports', name: 'Post Reports',     url: 'https://feeds.megaphone.fm/postreports' },
  { id: 'marketplace', name: 'Marketplace',      url: 'https://www.marketplace.org/feed/podcast/marketplace' },
  { id: 'pbs',         name: 'PBS Newshour',     url: 'https://www.pbs.org/newshour/feeds/rss/podcasts/show' }
];

const NEWS_FEEDS = [
  { name: 'BBC WORLD',    url: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
  { name: 'NPR',          url: 'https://feeds.npr.org/1001/rss.xml' },
  { name: 'ARS TECHNICA', url: 'https://feeds.arstechnica.com/arstechnica/index' },
  { name: 'HACKER NEWS',  url: 'https://hnrss.org/frontpage' },
  { name: 'TECHDIRT',     url: 'https://www.techdirt.com/techdirt_rss.xml' }
];

const EPISODES_SHOWN = 3;
const NEWS_ITEMS_SHOWN = 6;

// =====================================================================
// PROXY — hits this same PHP file server-side
// =====================================================================
async function fetchFeed(url) {
  const endpoint = `?feed=${encodeURIComponent(url)}`;
  const res = await fetch(endpoint);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.items || [];
}

// =====================================================================
// TABS
// =====================================================================
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('panel-' + btn.dataset.panel).classList.add('active');
  });
});

// =====================================================================
// HELPERS
// =====================================================================
function timeAgo(str) {
  if (!str) return '';
  const d = new Date(str);
  if (isNaN(d)) return '';
  const s = (Date.now() - d.getTime()) / 1000;
  if (s < 60)    return `${Math.floor(s)}s`;
  if (s < 3600)  return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  return `${Math.floor(s / 86400)}d`;
}

function fmtTime(s) {
  if (!isFinite(s) || isNaN(s)) return '--:--';
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
}

function skel(n = 2) {
  return Array.from({ length: n }, (_, i) => {
    const d = document.createElement('div');
    d.className = 'skeleton';
    d.style.width = (52 + i * 14) + '%';
    return d;
  });
}

// =====================================================================
// AUDIO MANAGER — one shared instance, swapped per episode
// =====================================================================
const audio = new Audio();
audio.preload = 'none';
let activePlayBtn = null;
let activeStopBtn = null;
let activeNowPlaying = null;
let progressTimer = null;

function stopAll() {
  audio.pause();
  audio.src = '';
  clearInterval(progressTimer);
  progressTimer = null;
  if (activePlayBtn) activePlayBtn.textContent = '▶';
  if (activeNowPlaying) activeNowPlaying.textContent = 'No episode selected';
  activePlayBtn = null;
  activeStopBtn = null;
  activeNowPlaying = null;
}

function attachPlayer(playBtn, stopBtn, scrubber, timeEl, nowPlaying) {
  playBtn.addEventListener('click', () => {
    if (!audio.src) return;
    // If this player's stop btn matches the active one, it's the current feed
    if (activeStopBtn === stopBtn) {
      if (audio.paused) {
        audio.play().catch(() => { nowPlaying.textContent = '⚠ Tap play again'; });
      } else {
        audio.pause();
      }
    } else {
      // Different feed — stop current, start this one
      stopAll();
      activePlayBtn    = playBtn;
      activeStopBtn    = stopBtn;
      activeNowPlaying = nowPlaying;
      audio.play().catch(() => { nowPlaying.textContent = '⚠ Tap play again'; });
    }
  });

  stopBtn.addEventListener('click', () => {
    if (activeStopBtn === stopBtn) stopAll();
  });

  audio.addEventListener('play', () => {
    if (activePlayBtn) activePlayBtn.textContent = '⏸';
    clearInterval(progressTimer);
    progressTimer = setInterval(() => {
      if (audio.duration > 0) {
        scrubber.value = (audio.currentTime / audio.duration) * 100;
        timeEl.textContent = fmtTime(audio.currentTime);
      }
    }, 500);
  });

  audio.addEventListener('pause', () => {
    if (activePlayBtn) activePlayBtn.textContent = '▶';
    clearInterval(progressTimer);
  });

  audio.addEventListener('ended', () => {
    if (activePlayBtn) activePlayBtn.textContent = '▶';
    scrubber.value = 0;
    timeEl.textContent = '--:--';
    clearInterval(progressTimer);
  });

  audio.addEventListener('error', () => {
    if (activeNowPlaying) activeNowPlaying.textContent = '⚠ Could not load audio';
    if (activePlayBtn) activePlayBtn.textContent = '▶';
    clearInterval(progressTimer);
  });

  scrubber.addEventListener('input', () => {
    if (audio.duration) audio.currentTime = (scrubber.value / 100) * audio.duration;
  });
}

function loadEpisode(url, title, playBtn, stopBtn, scrubber, timeEl, nowPlaying) {
  stopAll();
  activePlayBtn    = playBtn;
  activeStopBtn    = stopBtn;
  activeNowPlaying = nowPlaying;

  audio.src = url;
  audio.load();
  nowPlaying.textContent = `▶ ${title}`;
  scrubber.value = 0;
  timeEl.textContent = '--:--';
  playBtn.textContent = '▶';

  audio.play().catch(() => { nowPlaying.textContent = '⚠ Tap play to start'; });
}

// =====================================================================
// PODCAST UI
// =====================================================================
function makePodBlock(feed) {
  const block = document.createElement('div');
  block.className = 'pod-block';

  // Header
  const hdr = document.createElement('div');
  hdr.className = 'pod-header';
  hdr.textContent = feed.name;
  block.appendChild(hdr);

  // Player row
  const row = document.createElement('div');
  row.className = 'player-row';

  const playBtn = document.createElement('button');
  playBtn.className = 'player-btn';
  playBtn.textContent = '▶';
  playBtn.title = 'Play / Pause';

  const stopBtn = document.createElement('button');
  stopBtn.className = 'player-btn';
  stopBtn.textContent = '⏹';
  stopBtn.title = 'Stop';

  const scrubber = document.createElement('input');
  scrubber.type = 'range';
  scrubber.className = 'scrubber';
  scrubber.min = 0; scrubber.max = 100; scrubber.step = 0.1; scrubber.value = 0;

  const timeEl = document.createElement('span');
  timeEl.className = 'time-el';
  timeEl.textContent = '--:--';

  row.append(playBtn, stopBtn, scrubber, timeEl);
  block.appendChild(row);

  // Now-playing line
  const nowPlaying = document.createElement('div');
  nowPlaying.className = 'now-playing';
  nowPlaying.textContent = 'No episode selected';
  block.appendChild(nowPlaying);

  // Wire up (shared audio object, this feed's controls)
  attachPlayer(playBtn, stopBtn, scrubber, timeEl, nowPlaying);

  // Episode list placeholder
  const epList = document.createElement('div');
  epList.className = 'ep-list';
  skel(EPISODES_SHOWN).forEach(s => epList.appendChild(s));
  block.appendChild(epList);

  return { block, epList, playBtn, stopBtn, scrubber, timeEl, nowPlaying };
}

async function loadPodcasts() {
  const container = document.getElementById('pod-container');
  container.innerHTML = '';

  // Build all blocks immediately (skeleton state)
  const built = PODCAST_FEEDS.map(feed => {
    const ui = makePodBlock(feed);
    container.appendChild(ui.block);
    return { feed, ui };
  });

  // Fetch all concurrently, populate as they resolve
  await Promise.allSettled(built.map(async ({ feed, ui }) => {
    const { epList, playBtn, stopBtn, scrubber, timeEl, nowPlaying } = ui;
    try {
      const items = await fetchFeed(feed.url);
      epList.innerHTML = '';

      if (!items.length) {
        epList.innerHTML = '<div class="msg error">No episodes found</div>';
        return;
      }

      items.slice(0, EPISODES_SHOWN).forEach((item, idx) => {
        const title    = item.title || `Episode ${idx + 1}`;
        const audioUrl = item.audio_url;
        const ts       = timeAgo(item.pub);

        const row = document.createElement('div');
        row.className = 'ep-row' + (audioUrl ? '' : ' no-audio');

        const titleEl = document.createElement('span');
        titleEl.className = 'ep-title';
        titleEl.textContent = title;

        const tsEl = document.createElement('span');
        tsEl.className = 'ep-ts';
        tsEl.textContent = ts;

        row.append(titleEl, tsEl);

        if (audioUrl) {
          row.addEventListener('click', () => {
            loadEpisode(audioUrl, title, playBtn, stopBtn, scrubber, timeEl, nowPlaying);
          });
        }

        epList.appendChild(row);
      });

    } catch (e) {
      epList.innerHTML = `<div class="msg error">⚠ ${e.message}</div>`;
    }
  }));
}

// =====================================================================
// NEWS UI
// =====================================================================
async function loadNews() {
  const container = document.getElementById('news-container');
  container.innerHTML = '';

  await Promise.allSettled(NEWS_FEEDS.map(async (feed) => {
    const block = document.createElement('div');
    block.className = 'feed-block';

    const label = document.createElement('div');
    label.className = 'feed-label';
    label.textContent = `[${feed.name}]`;
    block.appendChild(label);

    // Skeleton
    skel(NEWS_ITEMS_SHOWN).forEach(s => block.appendChild(s));
    container.appendChild(block);

    try {
      const items = await fetchFeed(feed.url);

      // Remove skeletons
      block.querySelectorAll('.skeleton').forEach(s => s.remove());

      if (!items.length) {
        const m = document.createElement('div');
        m.className = 'msg error';
        m.textContent = 'No items';
        block.appendChild(m);
        return;
      }

      items.slice(0, NEWS_ITEMS_SHOWN).forEach(item => {
        const a = document.createElement('a');
        a.className = 'news-item';
        a.href = item.link || '#';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const titleEl = document.createElement('span');
        titleEl.textContent = item.title || 'Untitled';

        const ts = document.createElement('span');
        ts.className = 'ts';
        ts.textContent = timeAgo(item.pub) ? timeAgo(item.pub) + ' ago' : '';

        a.append(titleEl, ts);
        block.appendChild(a);
      });

    } catch (e) {
      block.querySelectorAll('.skeleton').forEach(s => s.remove());
      const m = document.createElement('div');
      m.className = 'msg error';
      m.textContent = `⚠ ${e.message}`;
      block.appendChild(m);
    }
  }));
}

// =====================================================================
// INIT
// =====================================================================
loadPodcasts();
loadNews();
</script>
</body>
</html>