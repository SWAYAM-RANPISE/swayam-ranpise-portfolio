/* Append-only bridge: add one script tag to a COPY of the original HTML, after scripts.js. */
(function () {
  var files = [
    "notion-manuscripts/youtube-english.js",
    "notion-manuscripts/youtube-hinglish.js",
    "notion-manuscripts/youtube-marathi.js",
    "notion-manuscripts/editorial-english.js",
    "notion-manuscripts/editorial-marathi.js",
    "notion-manuscripts/brand-campaigns.js",
    "notion-manuscripts/brand-campaigns-30s-dec-2026.js",
    "notion-manuscripts/film-screenplays.js"
  ];
  function cleanNotionMarkdown(input) {
    return String(input || "")
      .replace(/<br\s*\/?\s*>/gi, "\n")
      .replace(/<b>([\s\S]*?)<\/b>/gi, "**$1**")
      .replace(/<strong>([\s\S]*?)<\/strong>/gi, "**$1**")
      .replace(/<i>([\s\S]*?)<\/i>/gi, "*$1*")
      .replace(/<em>([\s\S]*?)<\/em>/gi, "*$1*")
      .replace(/<page\s+url="[^"]*"\s*>([\s\S]*?)<\/page>/gi, "$1")
      .replace(/<mention\s+url="[^"]*"\s*>([\s\S]*?)<\/mention>/gi, "$1")
      .replace(/<callout\b[^>]*>/gi, "").replace(/<\/callout>/gi, "")
      .replace(/<columns\s*>|<\/columns>|<column\b[^>]*>|<\/column>/gi, "")
      .replace(/<span\b[^>]*>/gi, "").replace(/<\/span>/gi, "")
      .replace(/<table-of-contents\s*\/?\s*>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/\\\$/g, "$")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  function finish() {
    var pages = window.NOTION_MANUSCRIPTS || {};
    window.SCRIPTS = window.SCRIPTS || {};
    Object.keys(pages).forEach(function (id) {
      var page = pages[id];
      if (page && typeof page.content === "string") {
        window.SCRIPTS[id] = cleanNotionMarkdown(page.content);
      }
    });
    window.NOTION_MANUSCRIPTS_READY = true;
    if (typeof route === "function") route();
  }
  var index = 0;
  function loadNext() {
    if (index >= files.length) { finish(); return; }
    var script = document.createElement("script");
    var file = files[index++];
    script.src = file;
    script.onload = function () {
      var category = file.indexOf("youtube-") >= 0 ? "youtube" :
        file.indexOf("editorial-") >= 0 ? "editorial" :
        file.indexOf("brand-campaigns") >= 0 ? "brand" :
        file.indexOf("film-screenplays") >= 0 ? "film" : "editorial";
      Object.keys(window.NOTION_MANUSCRIPTS || {}).forEach(function (id) {
        var page = window.NOTION_MANUSCRIPTS[id];
        if (page && !page.category) page.category = category;
      });
      loadNext();
    };
    script.onerror = function () {
      console.error("Unable to load Notion manuscript file:", script.src);
      loadNext();
    };
    document.head.appendChild(script);
  }
  loadNext();
})();