---
layout: post
title: "One-liner podcast streaming"
date: 2023-04-25 11:52:36
categories: ["linux"]
tags: ["linux"]
description: "RSS script"
htmly_type: post
---

**Stream the first mp3 file linked in an RSS feed**
{: .codelabel}

```
mpv $(curl -s http://www.2600.com/oth-broadband.xml | grep -o 'https*://[^"]*mp3' | head -1)
```
**Download it**
{: .codelabel}

```
wget `curl -s http://www.2600.com/oth-broadband.xml | grep -o 'https*://[^"]*mp3' | head -1`
```

**Add it to current mpd playlist**
{: .codelabel}

```
mpc add `curl -s http://www.2600.com/oth-broadband.xml | grep -o 'https*://[^"]*mp3' | head -1`
```

<img loading="lazy" decoding="async" style=" border: 0; opacity: 1.0; box-shadow: none; margin: -5px 0 -30px 0" src="/filez/nebulogo4.png"
  onmouseover="this.src='/filez/nebulogo3.png'"
  onmouseout="this.src='/filez/nebulogo4.png'"/>