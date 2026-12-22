// Work previews play only while visible.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!still) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: 0.2 });
  document.querySelectorAll('.work video').forEach(v => { v.muted = true; io.observe(v); });
}

// Enlarge figures.
const box = document.getElementById('box'), big = box.querySelector('img');
document.querySelectorAll('.zoom').forEach(b => b.addEventListener('click', () => {
  const i = b.querySelector('img');
  big.src = i.src; big.alt = i.alt; box.showModal(); box.querySelector('div').scrollTop = 0;
}));
box.addEventListener('click', () => box.close());

// Benchmark table filters.
let group = ''; const need = new Set();
const table = document.querySelector('.t4');
function apply() {
  let n = 0;
  table.querySelectorAll('tbody').forEach(tb => {
    let k = 0;
    tb.querySelectorAll('tr[data-d]').forEach(r => {
      const has = r.dataset.d.split(' ');
      const ok = (group === '' || tb.dataset.g === group) && [...need].every(d => has.includes(d));
      r.hidden = !ok; if (ok) k++;
    });
    tb.hidden = !k; n += k;
  });
  document.getElementById('count').textContent = n + ' of 62 shown';
}
document.querySelectorAll('#fg button').forEach(b => b.onclick = () => {
  group = b.dataset.g;
  document.querySelectorAll('#fg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  apply();
});
document.querySelectorAll('#fd button').forEach(b => b.onclick = () => {
  const d = b.dataset.d, on = !need.has(d);
  on ? need.add(d) : need.delete(d);
  b.setAttribute('aria-pressed', on); apply();
});

// Copy citation.
const copy = document.getElementById('copy');
copy.onclick = async () => {
  try { await navigator.clipboard.writeText(document.getElementById('bib').textContent); copy.textContent = 'Copied'; }
  catch { copy.textContent = 'Failed'; }
  setTimeout(() => copy.textContent = 'Copy', 1600);
};
