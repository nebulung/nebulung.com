---
layout: page
title: "Category: games"
permalink: /category-games-md-backup/
published: false
description: Posts in the games category.
---

# games

<nav class="post-list">{% for post in site.categories.games %}<a href="{{ post.url | relative_url }}"><span class="pl-date">{{ post.date | date: "%Y-%m-%d" }}</span><span class="pl-title">{{ post.title }}</span></a>{% endfor %}</nav>
