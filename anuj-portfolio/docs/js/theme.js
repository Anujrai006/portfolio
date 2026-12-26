// Black / white button. The choice is remembered.
(function () {
  const root = document.documentElement;
  let theme = 'dark';
  try { theme = localStorage.getItem('theme') || theme; } catch (e) {}
  root.dataset.theme = theme;
  document.getElementById('theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });
})();
