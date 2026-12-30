const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Top figure: follow one request through Lost and Found
const fig = $('.fig');
if (fig) {
  const shared = ['browser', '.w1', 'caddy', '.w2', 'router', '.w3', 'service', '.w4', 'repo', '.w5'];
  const asks = {
    claim: {
      route: 'POST /claims/7/decision',
      path: ['.w6', '.w7', '.w8', 'one'],
      say: 'If my code ever let a second approval through, the database would refuse it.',
      more: 'Approving a claim shares someone’s contact details, so one approval per item is a rule in the database itself.',
    },
    search: {
      route: 'GET /items?q=calculator',
      path: ['.w6', '.w9', 'words'],
      say: 'A distinctive word comes back in about 3 ms, measured on 400,000 test rows.',
      more: 'A very common word skips the index and takes about 150 ms, because reading the whole table is the better plan there.',
    },
    report: {
      route: 'POST /items',
      path: ['.w10', 'status'],
      say: 'Every report is checked before it reaches the database.',
      more: 'After that, an item can only be in one of a fixed set of stages, from reported to closed.',
    },
  };

  const follow = (name) => {
    const ask = asks[name];
    for (const el of $$('.on', fig)) el.classList.remove('on', 'last');
    void fig.offsetWidth; // restart the wires from empty
    const steps = [...shared, ...ask.path];
    steps.forEach((step, i) => {
      const el = $(step[0] === '.' ? step : `[data-n=${step}]`, fig);
      el.style.setProperty('--t', `${i * .13}s`);
      el.classList.add('on');
      if (i === steps.length - 1) el.classList.add('last');
    });
    for (const b of $$('.tabs button', fig)) b.setAttribute('aria-pressed', b.dataset.ask === name);
    $('#route').textContent = ask.route;
    $('#say').textContent = ask.say;
    $('#more').textContent = ask.more;
  };

  for (const b of $$('.tabs button', fig)) {
    b.addEventListener('click', () => {
      $('.fig-say', fig).setAttribute('aria-live', 'polite');
      follow(b.dataset.ask);
    });
  }
  follow('claim');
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
