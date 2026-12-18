---
layout: post
title: "Terminal Ambience Generator"
date: 2024-04-18 00:00:08
categories: ["linux"]
tags: ["linux"]
description: "White Noise"
htmly_type: post
---

**White Noise**
{: .codelabel}

```
play -n -c1 synth whitenoise band -n 100 20 band -n 50 20 gain +25  fade h 1 864000 1
```

**Wider Stereo Field**
{: .codelabel}

```
play -n -c2 synth whitenoise band -n 100 24 band -n 300 100 gain +20
```

**Pink Noise**
{: .codelabel}

```
play -c2 -n synth pinknoise band -n 280 80 band -n 60 25 gain +20 treble +40 500 bass -3 20 flanger 4 2 95 50 .3 sine 50 lin
```

**Uses SoX**
{: .codelabel}

```
sudo pacman -Syu sox
```
