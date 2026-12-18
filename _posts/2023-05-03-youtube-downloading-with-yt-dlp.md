---
layout: post
title: "Youtube downloading with yt-dlp"
date: 2023-05-03 16:10:26
categories: ["linux"]
tags: ["linux"]
description: "Get yt-dlp sudo wget https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -O /usr/local/bin/yt-dlp sudo chmod a+rx /usr/local/bin/yt-dlp"
htmly_type: post
---

<div id="codelabel">Get yt-dlp</div>

```
wget https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp
```

    chmod a+rx /usr/local/bin/yt-dlp

<div id="codelabel">Best audio and video merged into a single file</div>

```
yt-dlp -f 'bv*+ba' https://www.youtube.com/watch?v=nK9-feOHdcA -o '%(id)s.%(ext)s'
```

<div id="codelabel">To avoid webm, use --list-formats and the -f switch</div>

    yt-dlp --list-formats https://www.youtube.com/watch?v=nK9-feOHdcA

    yt-dlp -f 137 https://www.youtube.com/watch?v=nK9-feOHdcA