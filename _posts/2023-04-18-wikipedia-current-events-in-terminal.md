---
layout: post
title: "Wikipedia current events in terminal"
date: 2023-04-18 21:00:38
categories: ["linux"]
tags: ["linux"]
description: "Simple w3m -dump https://en.wikipedia.org/wiki/Portal:Current_events | less +/\"$(date '+%B %d')\" Filtered w3m -dump"
htmly_type: post
---

<div id="codelabel">Simple</div>

```
w3m -dump https://en.wikipedia.org/wiki/Portal:Current_events | less +/"$(date '+%B %d')"
```

<div id="codelabel">Filtered <a href="#img1">-output</a>
<a href="#" class="lightbox" id="img1">
  <span style="background-image: url(/filez/output.png)"></span></a></div>
    w3m -dump https://en.wikipedia.org/wiki/Portal:Current_events | grep -v -e "^  • edit" -e "^  • watch" -e "^  • history" | cat -s | less +/"$(date "+%B %d")"

<style>
.lightbox {
  display: none;
  position: fixed;
  z-index: 999;
  height: 1090px;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  padding: 0;
  padding-top: 40px;
  background: #0e1920 url(https://i.imgur.com/mZLfWl7.png);
  background-size: 166px 166px;
  transition: all 0.3s ease;
  animation: animated-bg 100s linear infinite;
  box-shadow: 1px 0px 24px 4px rgba(0,0,0,1);
-webkit-box-shadow: 1px 0px 24px 4px rgba(0,0,0,1);
-moz-box-shadow: 1px 0px 24px 4px rgba(0,0,0,1);
}
.lightbox:target {
  display: block;
}
.lightbox span {
  display: block;
  width: 100%;
  height: 100%;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}
</style>