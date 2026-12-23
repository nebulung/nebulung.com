---
layout: page
title: "Feeds"
permalink: /feeds/
description: "RSS feeds"
---

<script type="text/javascript" src="https://rss2json.com/gfapi.js"></script>
<script type="text/javascript" src="/filez/rssdisplayer.js"></script>

<style>
ul.custom-dots {
  list-style: none;
  padding-left: 1em;
}

ul.custom-dots li {
  position: relative;
  color: #4A724E;
  margin-bottom: 0.2em;
}

ul.custom-dots li::before {
  content: "•";
  position: absolute;
  left: -1em;
  color: #4A724E;
  text-shadow: 0 0 6px #4A724E;
  animation: pulse 1.8s infinite ease-in-out;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}
</style>


<h1>Reddit News</h1>
<script type="text/javascript">
new rssdisplayer("redditdiv", "https://www.reddit.com/r/news/.rss", 10);
</script>

<h1>Reddit Politics</h1>
<script type="text/javascript">
new rssdisplayer("polidiv", "https://www.reddit.com/r/politics/.rss", 10);
</script>

<h1>Reddit AI</h1>
<script type="text/javascript">
new rssdisplayer("aidiv", "https://www.reddit.com/r/artificial/new/.rss", 10);
</script>

<h1>Reddit Technology</h1>
<script type="text/javascript">
new rssdisplayer("techdiv", "https://www.reddit.com/r/technology/.rss", 10);
</script>

<h1>Reddit Science</h1>
<script type="text/javascript">
new rssdisplayer("redditsciencediv", "https://www.reddit.com/r/science/.rss", 10);
</script>

<h1>Reddit Singularity</h1>
<script type="text/javascript">
new rssdisplayer("singdiv", "https://www.reddit.com/r/singularity/new/.rss", 10);
</script>

<h1>Scientific American</h1>
<script type="text/javascript">
new rssdisplayer("sciencediv", "https://www.scientificamerican.com/platform/syndication/rss/", 10);
</script>

<h1>Google News</h1>
<script type="text/javascript">
new rssdisplayer("googlediv", "https://news.google.com/news?cf=all&hl=en&pz=1&ned=us&output=rss", 10)
</script>

<h1>Ars Techinica</h1>
<script type="text/javascript">
new rssdisplayer("arsdiv", "https://feeds.arstechnica.com/arstechnica/index", 10)
</script>

<!-- <h1>Metafilter</h1>
<script type="text/javascript">
new rssdisplayer("metadiv", "https://rss.metafilter.com/metafilter.rss", 10)
</script> -->

<h1>Hacker News</h1>
<script type="text/javascript">
new rssdisplayer("hackdiv", "https://hnrss.org/newest", 10)
</script>

<!-- <h1>jwz</h1>
<script type="text/javascript">
new rssdisplayer("zwzdiv", "https://cdn.jwz.org/blog/feed/", 10);
</script> -->

<h1>Slashdot</h1>
<script type="text/javascript">
new rssdisplayer("slashdiv", "https://rss.slashdot.org/Slashdot/slashdotMain", 10);
</script>

<h1>NPR News</h1>
<script type="text/javascript">
new rssdisplayer("nprdiv", "https://feeds.npr.org/1001/rss.xml", 10);
</script>

<h1>Futurism</h1>
<script type="text/javascript">
new rssdisplayer("futdiv", "https://futurism.com/feed", 10);
</script>

<h1>Science Daily</h1>
<script type="text/javascript">
new rssdisplayer("scidailydiv", "https://www.sciencedaily.com/rss/top/science.xml", 10);
</script>
<h1>Reddit Gamedev</h1>
<script type="text/javascript">
new rssdisplayer("gamedevdiv", "https://www.reddit.com/r/gamedev/new/.rss?limit=25", 10);
</script>

<h1>Reddit Godot</h1>
<script type="text/javascript">
new rssdisplayer("godotdiv", "https://www.reddit.com/r/godot/new/.rss", 10);
</script>

<h1>Reddit Vibe Coding</h1>
<script type="text/javascript">
new rssdisplayer("vibecodingdiv", "https://www.reddit.com/r/vibecoding/new/.rss", 10);
</script>

<h1>Reddit Claude Code</h1>
<script type="text/javascript">
new rssdisplayer("claudecodediv", "https://www.reddit.com/r/ClaudeCode/new/.rss", 10);
</script>

<h1>Reddit AIGameDev</h1>
<script type="text/javascript">
new rssdisplayer("aigamedevdiv", "https://www.reddit.com/r/aigamedev/new/.rss", 10);
</script>

<h1>Reddit ClaudeGameDev</h1>
<script type="text/javascript">
new rssdisplayer("claudegamedevdiv", "https://www.reddit.com/r/claudegamedev/new/.rss", 10);
</script>
