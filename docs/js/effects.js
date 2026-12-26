// Light that follows the cursor on the Build, Prove and Learn cards
document.querySelectorAll('.feature').forEach(card => card.addEventListener('mousemove', e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--x', e.clientX - r.left + 'px');
  card.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// Changing examples inside the Prove and Learn cards
const prove = document.getElementById('prove-demo');
const learn = document.getElementById('learn-demo');
const tools = ['Python', 'Django', 'Flask', 'JavaScript', 'PHP', 'HTML'];
let step = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    step++;
    const n = 1 + step % 9;
    prove.textContent = `${n} + ${n + 1} + ${n + 2} = ${3 * n + 3}`;
    learn.textContent = tools[step % tools.length];
  }, 900);
}

// Tap support for the portrait and the project preview
document.querySelectorAll('.portrait, .shot').forEach(b => b.addEventListener('click', () => {
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
}));

// Highlight the menu link of the section on screen
const links = [...document.querySelectorAll('.top nav a')];
const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => watcher.observe(s));
