/* Notion manuscript bridge. Load this after the original scripts.js and all four scripts-0N.js files. */
(function () {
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
  var pages = window.NOTION_MANUSCRIPTS || {};
  Object.keys(pages).forEach(function (id) {
    var page = pages[id];
    if (page && typeof page.content === "string") {
      window.SCRIPTS[id] = cleanNotionMarkdown(page.content);
    }
  });
  window.NOTION_MANUSCRIPTS_READY = true;
})();