---
layout: page
title: Search
permalink: /search/
description: Search posts on nebulung.com.
---

# Search

<form id="search-form" role="search">
  <input class="search-input" type="text" id="search-box" name="q" placeholder="search posts" aria-label="Search posts">
  <input class="search-button" type="submit" value="go">
</form>

<div id="search-results"></div>

<script>
(function() {
  var box = document.getElementById('search-box');
  var out = document.getElementById('search-results');
  var index = null;
  function render(q) {
    if (!index) { out.textContent = 'loading index…'; return; }
    q = q.trim().toLowerCase();
    if (!q) { out.innerHTML = ''; return; }
    var terms = q.split(/\s+/);
    var hits = index.filter(function(p) {
      var hay = (p.title + ' ' + p.categories + ' ' + p.tags + ' ' + p.content).toLowerCase();
      return terms.every(function(t) { return hay.indexOf(t) !== -1; });
    });
    if (!hits.length) { out.innerHTML = '<p>no posts match.</p>'; return; }
    out.innerHTML = '<p>' + hits.length + ' result' + (hits.length === 1 ? '' : 's') + '</p>' +
      hits.map(function(p) {
        return '<div class="search-hit"><a href="' + p.url + '">' + p.title + '</a>' +
          ' <span class="archive-cat">' + p.date + ' · ' + p.categories + '</span>' +
          '<p>' + p.excerpt + '</p></div>';
      }).join('');
  }
  fetch('{{ "/search.json" | relative_url }}')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      index = data;
      var q = new URLSearchParams(location.search).get('q') || '';
      box.value = q;
      render(q);
    })
    .catch(function() { out.textContent = 'search index failed to load.'; });
  document.getElementById('search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    history.replaceState(null, '', '?q=' + encodeURIComponent(box.value));
    render(box.value);
  });
  box.addEventListener('input', function() { render(box.value); });
})();
</script>
