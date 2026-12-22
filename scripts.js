/*
 * Swayam Ranpise — Fly Through the Night
 * Manuscript loader. The individual manuscript bodies are kept in numbered
 * source files to keep this file manageable. Loaded synchronously so the
 * portfolio can render its project-reader controls immediately afterwards.
 */
window.SCRIPTS = window.SCRIPTS || {};
(function () {
  ["scripts-01.js", "scripts-02.js", "scripts-03.js", "scripts-04.js"].forEach(function (file) {
    document.write('<script src="' + file + '"><\\/script>');
  });
})();
