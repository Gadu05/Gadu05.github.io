/* Carregado de forma síncrona no <head>: aplica o tema antes da primeira pintura.
   Arquivo externo (e não inline) para manter a CSP em script-src 'self'. */
(function () {
  var t = null;
  try { t = localStorage.getItem("theme"); } catch (e) { /* storage indisponível */ }
  if (t !== "light" && t !== "dark") {
    t = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.dataset.theme = t;
})();
