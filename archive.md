---
layout: page
title: Archive
permalink: /archive-md-backup/
published: false
description: Every post on nebulung.com, by category and year.
---

# Archive

## Categories

<nav class="post-list">{% for cat in site.categories %}<a href="{{ '/category/' | append: cat[0] | append: '/' | relative_url }}"><span class="pl-date">{{ cat[1].size }} posts</span><span class="pl-title">{{ cat[0] }}</span></a>{% endfor %}</nav>

## All posts

{% assign by_year = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
{% for year in by_year %}
### {{ year.name }}

<nav class="post-list">{% for post in year.items %}<a href="{{ post.url | relative_url }}"><span class="pl-date">{{ post.date | date: "%Y-%m-%d" }}</span><span class="pl-title">{{ post.title }}</span><span class="pl-cat">{{ post.categories | join: ", " }}</span></a>{% endfor %}</nav>
{% endfor %}
