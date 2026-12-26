// Moving skills strip
const track = document.querySelector('.track');
const info = document.getElementById('skill-info');
const originals = [...track.children];

// Show logo files from the logos folder, if you add them (.svg or .png)
const logoJobs = originals.map(pill => new Promise(done => {
  const mark = pill.querySelector('b');
  const img = new Image();
  img.alt = '';
  img.onload = () => { mark.replaceChildren(img); done(); };
  img.onerror = () => {
    img.onerror = done;
    img.src = mark.dataset.logo;
  };
  img.src = mark.dataset.logo.replace('.png', '.svg');
}));

// The list is copied so the strip can loop without a gap
const copies = originals.map(pill => {
  const copy = pill.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.tabIndex = -1;
  track.append(copy);
  return copy;
});
Promise.all(logoJobs).then(() => originals.forEach((pill, i) => {
  copies[i].querySelector('b').replaceChildren(...pill.querySelector('b').cloneNode(true).childNodes);
}));

track.querySelectorAll('.pill').forEach(pill => {
  const show = () => {
    const title = document.createElement('strong');
    title.textContent = pill.dataset.name + '. ';
    info.replaceChildren(title, pill.dataset.info);
  };
  pill.addEventListener('mouseenter', show);
  pill.addEventListener('focus', show);
  pill.addEventListener('click', show);
});
