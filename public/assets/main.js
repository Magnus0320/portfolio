const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Pool chart. s = steady sensors, d = drifting sensors
const fig = $('.fig');
if (fig) {
  const lines = {
    s: 'With steady sensors my model is close to perfect. That alone proves very little.',
    d: 'Once the gas sensors drift, both lose ground. My model stays ahead in all five runs.',
  };
  const say = $('#say');
  let touched = false;

  const show = (mode) => {
    for (const run of $$('.run', fig)) {
      const score = +run.dataset[mode];
      run.style.setProperty('--v', score);
      $('i', run).textContent = score.toFixed(score > .99 ? 3 : 2);
    }
    for (const b of $$('.tabs button', fig)) b.setAttribute('aria-pressed', b.dataset.m === mode);
    say.textContent = lines[mode];
  };

  for (const b of $$('.tabs button', fig)) {
    b.addEventListener('click', () => {
      touched = true;
      say.setAttribute('aria-live', 'polite');
      show(b.dataset.m);
    });
  }

  // Opening swim: steady first, then the drift that separates them
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const run of $$('.run', fig)) run.style.setProperty('--v', .32);
    requestAnimationFrame(() => requestAnimationFrame(() => { if (!touched) show('s'); }));
    setTimeout(() => { if (!touched) show('d'); }, 4200);
  }
}

// Two views per project panel
for (const panel of $$('.panel')) {
  const buttons = $$('.tog button', panel);
  const views = $$('.view', panel);
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    buttons.forEach((x, j) => x.setAttribute('aria-pressed', i === j));
    views.forEach((x, j) => { x.inert = i !== j; });
  }));
}

// Copy email, or select it when the clipboard is blocked
const copy = $('#copy');
if (copy) {
  const mail = $('.mail');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mail.textContent.trim());
      copy.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(mail);
      copy.textContent = 'Selected, now copy';
    }
    setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
  });
}
