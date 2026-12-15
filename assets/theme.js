// Se carga en <head> para aplicar el tema antes de pintar la página.
// Usa el tema guardado o, si no hay ninguno, el del sistema.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { /* sin almacenamiento */ }
  var system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.dataset.theme = saved === 'dark' || saved === 'light' ? saved : system;

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme');
    function label() {
      button.textContent = root.dataset.theme === 'dark' ? button.dataset.light : button.dataset.dark;
    }
    button.hidden = false;
    label();
    button.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* sin almacenamiento */ }
      label();
    });
  });
})();
