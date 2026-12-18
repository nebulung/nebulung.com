---
layout: page
title: "Category: art"
permalink: /category-art-md-backup/
published: false
description: Posts in the art category.
---

# art

<nav class="post-list">{% for post in site.categories.art %}<a href="{{ post.url | relative_url }}"><span class="pl-date">{{ post.date | date: "%Y-%m-%d" }}</span><span class="pl-title">{{ post.title }}</span></a>{% endfor %}</nav>
