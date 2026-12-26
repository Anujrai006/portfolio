// Research page: check the result for any numbers
const n = document.getElementById('start'), k = document.getElementById('count');
function check() {
  const out = document.getElementById('answer');
  const a = Number(n.value), c = Number(k.value);
  if (!Number.isInteger(a) || !Number.isInteger(c) || a < 1 || a > 1000000 || c < 2 || c > 50) {
    out.textContent = 'Use a whole starting number from 1 to 1000000 and a count from 2 to 50.';
    return;
  }
  let sum = 0n, product = 1n;
  for (let i = 0; i < c; i++) { const x = BigInt(a + i); sum += x; product *= x; }
  let x = sum, y = product;
  while (y) [x, y] = [y, x % y];
  out.textContent = `Numbers ${a} to ${a + c - 1}. Sum: ${sum}. Product: ${product}. Greatest common factor: ${x}.`;
}
if (n) { n.addEventListener('input', check); k.addEventListener('input', check); check(); }
