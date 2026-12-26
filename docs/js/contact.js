// Copy buttons
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
  const fail = () => { b.textContent = 'Select the text above to copy'; };
  if (!navigator.clipboard) return fail();
  navigator.clipboard.writeText(b.dataset.copy).then(() => { b.textContent = 'Copied'; }, fail);
}));

// Message form
const form = document.getElementById('message-form');
const note = document.getElementById('form-note');
const gmail = document.getElementById('gmail');
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
const endpoint = local ? '/api/messages' : ONLINE_ENDPOINT;
const gmailBase = gmail.href;

form.addEventListener('input', () => {
  gmail.href = gmailBase + '&su=' + encodeURIComponent('Hello from ' + form.elements.name.value) +
    '&body=' + encodeURIComponent(form.elements.message.value);
});

if (endpoint) {
  document.getElementById('send').hidden = false;
} else {
  gmail.classList.add('main');
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!endpoint) return;
  const button = document.getElementById('send');
  button.disabled = true;
  note.textContent = 'Sending...';
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    note.textContent = 'Message sent. Thank you.';
  } catch (err) {
    note.textContent = 'The message did not send. Check the fields, or use Open in Gmail.';
  }
  button.disabled = false;
});
