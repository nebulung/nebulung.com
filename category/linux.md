---
layout: page
title: "Category: linux"
permalink: /category/linux/
description: Posts in the linux category.
---

# linux

{% for post in site.categories.linux %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
