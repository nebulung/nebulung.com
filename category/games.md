---
layout: page
title: "Category: games"
permalink: /category/games/
description: Posts in the games category.
---

# games

{% for post in site.categories.games %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
