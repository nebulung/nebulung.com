---
published: false
layout: page
title: "test"
permalink: /test/
description: "body { background: #111; color: #eee; font-family: sans-serif; margin:0; padding:1em; } nav { display:flex; border-bottom:1px solid #444;"
---

<style>
.rss-container {
  width: 570px;
  margin: 0 auto;
}
.rssnav {
  display: flex;
}
.tab2 {
  flex: 1;  /* Ensures tabs are equal width */
  padding: 0.5em;
  text-align: center;
  cursor: pointer;
  background: none;
  border: none;
  color: #456B4A;
  box-sizing: border-box;
  margin-bottom: 20px;
}
.tab2.active {
  font-weight: bold;
  border-bottom: 2px solid #456B4A;
}
.tab2:not(.active):hover {
  background: rgba(255,255,255,0.05);
}
.panel2 {
  display: none;
}
.panel2.active {
  display: block;
}
.post2 {
  display: flex;
  align-items: center;
  margin-left: 0.5em;
  margin-bottom: 0.25em;
}
.post2 img.thumb {
  width: 100px;
  height: 100px;
  object-fit: cover;
  margin-right: 0.5em;
}
.post2 a {
  text-decoration: none;
  font-size: 0.9em;
}
.post2 a:hover {
  text-decoration: underline;
}
.panel2 h3 {
  color: #586770;
  font-family: "Open Sans Condensed", "Open Sans", sans-serif;
  font-size: 20px !important;
  font-weight: 300;
  margin-top: 20px !important;
  margin-bottom: 20px !important;
  text-transform: capitalize;
  text-shadow: 2px 2px 0 rgba(0,0,0,0.1);
}
.thumb-wrapper {
  width: 100px; 
  height: 100px;
  display: inline-block;
  background: #0E1920;          /* neutral background */
  margin-right: 0.5em;
  flex-shrink: 0;
  border-radius: 3px;
}
.thumb-wrapper img {
  width: 100%; 
  height: 100%;
  object-fit: cover;
  display: block;
}
  </style>

<button class="tab2 active" data-tab="core">Core AI</button>
<button class="tab2" data-tab="art">AI Art</button>
<button class="tab2" data-tab="news">News</button>

<div id="core" class="panel2 active"></div>
<div id="art" class="panel2"></div>
<div id="news" class="panel2"></div>

<script>
const panel2s = {
  core:  document.getElementById('core'),
  art:   document.getElementById('art'),
  news:  document.getElementById('news')
};

const categories = {
  core: ['ChatGPT','OpenAI','Artificial','ArtificialInteligence',
         'MachineLearning','AIPromptProgramming','AGI',
         'LearnMachineLearning','LanguageTechnology'],
  art: ['StableDiffusion','Midjourney','deepdream','AIArt',
        'AIGenArt','dalle2','AInktober','AIArtists',
        'AIArtLounge','AIFabricated','HellaflyAI','AiMyArt'],
  news: ['News','Politics']
};

const proxy = url => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;

async function fetchCategory(key) {
  const panel = panel2s[key];
  for (const sub of categories[key]) {
    // add subreddit header
    const h3 = document.createElement('h3');
    h3.textContent = `r/${sub}`;
    h3.style.margin = '0.5em 0 0.2em';
    h3.style.fontSize = '1em';
    panel.appendChild(h3);

    try {
      const res = await fetch(proxy(`https://www.reddit.com/r/${sub}/.rss`));
      const xml = new DOMParser().parseFromString(await res.text(), 'application/xml');
      [...xml.querySelectorAll('entry, item')].slice(0, 100)  // limit to 3 posts per sub
        .forEach(item => {
          const title = item.querySelector('title')?.textContent || '';
          const linkEl = item.querySelector('link');
          const link = linkEl?.getAttribute('href') || linkEl?.textContent;
          const content = item.querySelector('content')?.textContent
                        || item.querySelector('description')?.textContent
                        || '';
          const thumb = content.match(/<img src="(.*?)"/)?.[1];
  
const div = document.createElement('div');
div.className = 'post2';
div.innerHTML = `
  ${thumb ? `
    <div class="thumb-wrapper">
      <img src="${thumb}" alt="">
    </div>` : `
    <div class="thumb-wrapper"></div>`}
  <a href="${link}" target="_blank">${title}</a>
`;
panel.appendChild(div);

        });
    } catch (e) {
      console.error('Error loading /r/' + sub, e);
      const errorMsg = document.createElement('div');
      errorMsg.textContent = `Failed to load r/${sub}`;
      errorMsg.style.fontSize = '0.8em';
      errorMsg.style.color = '#888';
      panel.appendChild(errorMsg);
    }
  }
}

// initialize tabs
fetchCategory('core');
fetchCategory('art');
fetchCategory('news');

document.querySelectorAll('.tab2').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.tab;
    document.querySelectorAll('.tab2').forEach(t => t.classList.toggle('active', t === btn));
    document.querySelectorAll('.panel2').forEach(p => p.classList.toggle('active', p.id === key));
  });
});
</script>