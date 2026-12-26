// Plays every time the site is opened or refreshed. Skip button or any key closes it.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Greek letter, the letter it becomes, and where it flies in from
  const letters = [
    ['α', 'A', '-40vw', '-30vh', '-90deg'],
    ['η', 'n', '-10vw', '45vh', '120deg'],
    ['μ', 'u', '10vw', '-45vh', '-120deg'],
    ['λ', 'j', '40vw', '30vh', '90deg']
  ];
  const glyphs = letters.map(([greek, latin, x, y, r], i) =>
    `<span class="glyph" style="--x:${x};--y:${y};--r:${r};--d:${i * 0.15}s;--turn:${1.9 + i * 0.18}s"><i>${greek}</i><b>${latin}</b></span>`
  ).join('');

  const intro = document.createElement('div');
  intro.className = 'intro';
  intro.innerHTML = `<div class="intro-name" role="img" aria-label="Anuj Rai"><span class="intro-word">${glyphs}</span><span class="rai">Rai</span></div><div class="intro-line"></div><button type="button">Skip</button>`;
  document.body.append(intro);

  const close = () => {
    intro.classList.add('done');
    setTimeout(() => intro.remove(), 700);
  };
  intro.querySelector('button').addEventListener('click', close);
  document.addEventListener('keydown', close, { once: true });
  setTimeout(close, 4800);
})();
