---
layout: post
title: "Terminal Ambience Generator"
date: 2024-04-18 00:00:08
categories: ["linux"]
tags: ["linux"]
description: "White Noise"
htmly_type: post
---

<div id="codelabel">White Noise</div>

```
play -n -c1 synth whitenoise band -n 100 20 band -n 50 20 gain +25  fade h 1 864000 1
```

<div id="codelabel">Wider Stereo Field</div>

```
play -n -c2 synth whitenoise band -n 100 24 band -n 300 100 gain +20
```

<div id="codelabel">Pink Noise</div>

```
play -c2 -n synth pinknoise band -n 280 80 band -n 60 25 gain +20 treble +40 500 bass -3 20 flanger 4 2 95 50 .3 sine 50 lin
```

<div id="codelabel">Uses SoX</div>

```
sudo pacman -Syu sox
```
