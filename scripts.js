/*
 * Swayam Ranpise — Fly Through the Night
 * Synchronous manuscript loader for the external portfolio index.
 */
window.SCRIPTS = window.SCRIPTS || {};
(function () {
  ["scripts-01.js", "scripts-02.js", "scripts-03.js", "scripts-04.js", "scripts-05.js"].forEach(function (file) {
    document.write('<script src="' + file + '"></scr' + 'ipt>');
  });
})();
