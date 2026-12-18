---
layout: page
title: "Category: art"
permalink: /category/art/
description: Posts in the art category.
---

# art

{% for post in site.categories.art %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}
