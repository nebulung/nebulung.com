---
layout: page
title: "Category: web"
permalink: /category-web-md-backup/
published: false
description: Posts in the web category.
---

# web

<nav class="post-list">{% for post in site.categories.web %}<a href="{{ post.url | relative_url }}"><span class="pl-date">{{ post.date | date: "%Y-%m-%d" }}</span><span class="pl-title">{{ post.title }}</span></a>{% endfor %}</nav>
