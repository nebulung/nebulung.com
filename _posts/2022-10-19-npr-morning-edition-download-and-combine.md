---
layout: post
title: "NPR Morning Edition"
date: 2022-10-19 11:56:15
categories: ["linux"]
tags: ["linux"]
description: "Downloads the Morning Edition programs, combines, adds cover art and sends to media player #!/bin/bash wget -q"
htmly_type: post
---

<div id="codelabel">Downloads the Morning Edition programs, combines, adds cover art and sends to media player</div>

```
#!/bin/bash
```

    wget -q "http://www.npr.org/programs/morning-edition/" -O-|grep "audio-module-listen"|grep ".mp3"|cut -d" -f4|grep -v "me_0"|while read mp3;do wget -P tmp "$mp3";done;cat tmp/* >npr.mp3

    wget https://i.imgur.com/w4yXFyO.png && eyeD3 -a NPR -t "Morning Edition" -A "Morning Edition" --add-image "w4yXFyO.png:FRONT_COVER" npr.mp3 && rm w4yXFyO.png && mpv --no-resume-playback npr.mp3 &

    exit 0

<div id="codelabel">Uses eyeD3 to write Mp3 tags</div>

```
sudo pacman -S python-eyed3
```
