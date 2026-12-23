// Shows an RSS feed as a list of links. The feed is fetched through the
// rss2json.com API (browsers can't read most feeds directly).
//
// Usage, where the list should appear:
//   new rssdisplayer("divid", "rssurl", numberofitems, "displayoptions")
// displayoptions is optional: "date", "snippet" and/or "description"
//
// Everything in a feed is written by someone else, so it only ever goes into
// the page as plain text, and only http(s) links are used. Never innerHTML.

function rssdisplayer(divid, url, feedlimit, showoptions) {
  this.showoptions = showoptions || "";
  this.feedlimit = feedlimit || 10;
  this.feedcontainer = document.createElement("div");
  this.feedcontainer.id = divid;
  this.feedcontainer.textContent = "Loading feed...";
  document.currentScript.insertAdjacentElement("afterend", this.feedcontainer);

  var displayer = this;
  fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(url))
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then(function (data) {
      if (data.status !== "ok") throw new Error(data.message || "feed error");
      displayer.show(data.items || []);
    })
    .catch(function (err) {
      console.error("Feed failed: " + url, err);
      displayer.feedcontainer.textContent = "This feed could not be loaded.";
    });
}

// Turns feed HTML such as "AT&amp;T <b>news</b>" into plain text. The parsed
// document is never shown, so nothing in it runs or loads.
rssdisplayer.plaintext = function (html) {
  var doc = new DOMParser().parseFromString(String(html || ""), "text/html");
  return doc.body.textContent.replace(/\s+/g, " ").trim();
};

// The link if it is an http(s) address, otherwise null (no javascript: links).
rssdisplayer.safelink = function (link) {
  try {
    var parsed = new URL(rssdisplayer.plaintext(link));
    return /^https?:$/.test(parsed.protocol) ? parsed.href : null;
  } catch (e) {
    return null;
  }
};

rssdisplayer.prototype.show = function (items) {
  var list = document.createElement("ul");
  list.className = "custom-dots";
  items.slice(0, this.feedlimit).forEach(function (item) {
    var row = document.createElement("li");
    var href = rssdisplayer.safelink(item.link);
    var title = document.createElement(href ? "a" : "span");
    if (href) title.href = href;
    title.textContent = rssdisplayer.plaintext(item.title) || href || "Untitled";
    row.appendChild(title);

    if (/date/i.test(this.showoptions) && item.pubDate) {
      var date = document.createElement("span");
      date.style.cssText = "color: gray; font-size: 90%";
      // The API gives UTC as "2026-12-23 14:51:23"
      date.textContent = " " + new Date(item.pubDate.replace(" ", "T") + "Z").toLocaleString();
      row.appendChild(date);
    }
    if (/description|snippet/i.test(this.showoptions)) {
      var text = rssdisplayer.plaintext(item.content || item.description);
      if (!/description/i.test(this.showoptions) && text.length > 120) text = text.slice(0, 117) + "...";
      row.appendChild(document.createElement("br"));
      row.appendChild(document.createTextNode(text));
    }
    list.appendChild(row);
  }, this);
  this.feedcontainer.replaceChildren(list);
};
