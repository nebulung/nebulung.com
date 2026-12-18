---
layout: page
title: "Category: music"
permalink: /category/music/
description: Posts in the music category.
---

# music

{% for post in site.categories.music %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
