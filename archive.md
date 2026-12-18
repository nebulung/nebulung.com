---
layout: page
title: Archive
permalink: /archive/
description: Every post on nebulung.com, by category and year.
---

# Archive

## Categories

{% for cat in site.categories %}
- [{{ cat[0] }}]({{ '/category/' | append: cat[0] | append: '/' | relative_url }}) ({{ cat[1].size }})
{% endfor %}

## All posts

{% assign by_year = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
{% for year in by_year %}
### {{ year.name }}

{% for post in year.items %}
- {{ post.date | date: "%Y-%m-%d" }} — [{{ post.title }}]({{ post.url | relative_url }}) <span class="archive-cat">{{ post.categories | join: ", " }}</span>
{% endfor %}
{% endfor %}

## Tags

{% assign tags = site.tags | sort %}
{% for tag in tags %}
<span id="tag-{{ tag[0] }}">**{{ tag[0] }}**</span> ({{ tag[1].size }}):
{% for post in tag[1] %}[{{ post.title }}]({{ post.url | relative_url }}){% unless forloop.last %} · {% endunless %}{% endfor %}

{% endfor %}
