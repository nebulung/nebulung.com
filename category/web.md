---
layout: page
title: "Category: web"
permalink: /category/web/
description: Posts in the web category.
---

# web

{% for post in site.categories.web %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
