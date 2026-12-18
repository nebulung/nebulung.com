---
layout: page
title: "Category: music"
permalink: /category-music-md-backup/
published: false
description: Posts in the music category.
---

# music

<nav class="post-list">{% for post in site.categories.music %}<a href="{{ post.url | relative_url }}"><span class="pl-date">{{ post.date | date: "%Y-%m-%d" }}</span><span class="pl-title">{{ post.title }}</span></a>{% endfor %}</nav>
