const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const desk = $('.desktop');
const tasks = $('.tasks');
const menu = $('.menu');
const off = $('.off');
const clock = $('.clock');
const wins = $$('.win');
const buttons = new Map();
const coarse = matchMedia('(pointer: coarse)').matches;
let z = 10;

const refresh = () => {
  wins.forEach((w) => {
    buttons.get(w)?.classList.toggle('on', w.classList.contains('top') && !w.classList.contains('min'));
  });
};

const raise = (w) => {
  z += 1;
  w.style.zIndex = z;
  wins.forEach((x) => {
    x.classList.toggle('top', x === w);
    x.classList.toggle('inactive', x !== w);
  });
  refresh();
};

const minimize = (w) => {
  w.classList.add('min');
  w.classList.remove('top');
  refresh();
};

const close = (w) => {
  w.classList.add('hidden');
  w.classList.remove('min', 'top', 'max');
  buttons.get(w)?.remove();
  buttons.delete(w);
  refresh();
};

const open = (id) => {
  const w = document.getElementById(id);
  if (!w) return;
  w.classList.remove('hidden', 'min');
  if (!buttons.has(w)) {
    const b = document.createElement('button');
    b.className = 'task';
    b.textContent = `${w.dataset.icon} ${w.dataset.title}`;
    b.addEventListener('click', () => {
      if (w.classList.contains('min')) {
        w.classList.remove('min');
        raise(w);
      } else if (w.classList.contains('top')) {
        minimize(w);
      } else {
        raise(w);
      }
    });
    tasks.append(b);
    buttons.set(w, b);
  }
  raise(w);
  if (id === 'cmd') $('[data-cmd-in]')?.focus();
};

wins.forEach((w) => {
  const bar = $('.titlebar', w);

  w.addEventListener('pointerdown', () => raise(w));

  $$('[data-act]', bar).forEach((b) => {
    b.addEventListener('click', () => {
      const act = b.dataset.act;
      if (act === 'min') minimize(w);
      else if (act === 'close') close(w);
      else w.classList.toggle('max');
    });
  });

  bar.addEventListener('dblclick', (e) => {
    if (!e.target.closest('button')) w.classList.toggle('max');
  });

  bar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || w.classList.contains('max')) return;
    const r = w.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    bar.setPointerCapture(e.pointerId);

    const move = (ev) => {
      const x = Math.min(Math.max(ev.clientX - dx, 80 - w.offsetWidth), desk.clientWidth - 80);
      const y = Math.min(Math.max(ev.clientY - dy, 0), desk.clientHeight - 28);
      w.style.left = `${x}px`;
      w.style.top = `${y}px`;
    };
    const up = () => {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', up);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', up);
  });
});

$$('[data-open]').forEach((el) => {
  const isIcon = el.classList.contains('icon');
  el.addEventListener(isIcon && !coarse ? 'dblclick' : 'click', (e) => {
    e.preventDefault();
    open(el.dataset.open);
    menu.classList.remove('open');
  });
  if (isIcon) {
    el.addEventListener('click', () => {
      $$('.icon').forEach((i) => i.classList.toggle('sel', i === el));
    });
  }
});

$('.start').addEventListener('click', () => menu.classList.toggle('open'));

document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.menu, .start')) menu.classList.remove('open');
  if (!e.target.closest('.icon')) $$('.icon').forEach((i) => i.classList.remove('sel'));
});

$('[data-off]').addEventListener('click', () => {
  menu.classList.remove('open');
  off.classList.add('on');
});
off.addEventListener('click', () => off.classList.remove('on'));

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent(`Enquiry from the IT Help website: ${f.get('name')}`);
  const body = encodeURIComponent(`${f.get('msg')}\n\nPhone: ${f.get('phone')}`);
  location.href = `mailto:${e.target.dataset.mail}?subject=${subject}&body=${body}`;
});

const tick = () => {
  clock.textContent = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};
tick();
setInterval(tick, 10000);

const sc = $('[data-sc]');
const scRows = $$('[data-row]', sc);
const scSum = $('[data-sum]', sc);

const scRefresh = () => {
  let yes = 0;
  let answered = 0;
  scRows.forEach((r) => {
    const v = $('input:checked', r)?.value;
    const pill = $('[data-pill]', r);
    pill.className = `pill${v === undefined ? '' : v === '1' ? ' ok' : ' bad'}`;
    pill.textContent = v === undefined ? 'Not set' : v === '1' ? 'OK' : 'Attention';
    $('[data-tip]', r).hidden = v !== '0';
    if (v !== undefined) answered += 1;
    if (v === '1') yes += 1;
  });
  const total = scRows.length;
  let level = '';
  let text = `Answered ${answered} of ${total}.`;
  if (answered === total) {
    level = yes === total ? ' ok' : yes >= 3 ? ' warn' : ' bad';
    text =
      yes === total
        ? `Looks good. All ${total} areas are in order.`
        : yes >= 3
          ? `${yes} of ${total} are in order. A few things are worth improving.`
          : `${yes} of ${total} are in order. We recommend taking a look.`;
  }
  scSum.className = `sc-sum${level}`;
  scSum.textContent = text;
};

sc.addEventListener('change', scRefresh);
scRefresh();

const tmWin = document.getElementById('taskmgr');
const tmRows = $$('[data-proc]');
const tmMsg = $('[data-tm-msg]');
const tmKill = $('[data-tm-kill]');
const tmStat = $('[data-tm-stat]');
let tmSel = null;

tmRows.forEach((r) => {
  r.addEventListener('click', () => {
    tmSel = r;
    tmRows.forEach((x) => x.classList.toggle('sel', x === r));
    tmKill.disabled = false;
  });
});

tmKill.addEventListener('click', () => {
  if (tmSel) tmMsg.textContent = `${$('td', tmSel).textContent}: ${tmSel.dataset.msg}`;
});

const tmTick = (force) => {
  if (!force && (tmWin.classList.contains('hidden') || tmWin.classList.contains('min'))) return;
  let total = 0;
  tmRows.forEach((r) => {
    const base = Number(r.dataset.cpu);
    const v = base === 0 || base === 99 ? base : Math.max(1, base + Math.round((Math.random() - 0.5) * 4));
    $('[data-cpu-cell]', r).textContent = String(v).padStart(2, '0');
    total += v;
  });
  tmStat.textContent = `Processes: ${tmRows.length}   CPU Usage: ${Math.min(100, total)}%`;
};

setInterval(tmTick, 1500);
tmTick(true);
$('.taskbar').addEventListener('contextmenu', (e) => {
  e.preventDefault();
  open('taskmgr');
});

const cmdWin = document.getElementById('cmd');
const cmdBox = $('[data-cmd]');
const cmdOut = $('[data-cmd-out]');
const cmdIn = $('[data-cmd-in]');
const cmdPrompt = 'C:\\Users\\Customer>';
const cmdHistory = [];
let cmdPos = 0;

const cmdWindows = {
  services: 'services',
  pricing: 'pricing',
  references: 'references',
  blog: 'blog',
  faq: 'faq',
  contact: 'contact',
  wizard: 'wizard',
  security: 'security',
  tasks: 'taskmgr',
};

const cmdPrint = (text = '') => {
  const line = document.createElement('div');
  line.textContent = text;
  cmdOut.append(line);
};

const cmdCommands = {
  help: () => {
    [
      'Available commands:',
      '',
      'services, pricing, references, blog, faq, contact',
      '    opens the matching window',
      'wizard, security, tasks',
      '    opens the tools',
      'dir, ver, date, time, whoami, echo, ping, cls, exit',
      '    classic commands',
    ].forEach(cmdPrint);
  },
  dir: () => {
    cmdPrint(` Directory of ${cmdPrompt.slice(0, -1)}`);
    cmdPrint('');
    Object.keys(cmdWindows).forEach((name) => cmdPrint(`<DIR>        ${name}`));
  },
  cls: () => {
    cmdOut.textContent = '';
  },
  ver: () => cmdPrint('IT Help [Version 1.0]'),
  date: () => cmdPrint(`The current date is: ${new Date().toLocaleDateString('en-US')}`),
  time: () => cmdPrint(`The current time is: ${new Date().toLocaleTimeString('en-US')}`),
  whoami: () => cmdPrint('customer\\guest'),
  echo: (arg) => cmdPrint(arg),
  ping: (arg) => {
    if (!arg) return cmdPrint('Usage: ping address');
    cmdPrint(`Pinging ${arg} with 32 bytes of data:`);
    [1, 2, 3, 4].forEach(() => cmdPrint(`Reply from ${arg}: bytes=32 time<1ms TTL=64`));
    return cmdPrint('Everything works. If it does not, you know who to call.');
  },
  format: (arg) => {
    cmdPrint(/^c:?$/i.test(arg) ? 'Access denied. Do you have a backup? Type: backup' : 'Usage: format drive:');
  },
  backup: () => {
    cmdPrint('A backup is a good thing to have. Opening the article on the 3-2-1 rule.');
    open('post-backup-3-2-1-rule');
  },
  exit: () => close(cmdWin),
};

const cmdRun = (raw) => {
  cmdPrint(`${cmdPrompt}${raw}`);
  const line = raw.trim();
  if (!line) return;
  const [name, ...rest] = line.split(/\s+/);
  const key = name.toLowerCase();
  if (key in cmdWindows) {
    cmdPrint(`Opening: ${key}`);
    open(cmdWindows[key]);
  } else if (Object.hasOwn(cmdCommands, key)) {
    cmdCommands[key](rest.join(' '));
  } else {
    cmdPrint(`'${name}' is not recognized as an internal or external command. Type help.`);
  }
};

cmdPrint('IT Help [Version 1.0]');
cmdPrint('Type help for a list of commands.');
cmdPrint('');

cmdIn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const value = cmdIn.value;
    if (value.trim()) cmdHistory.push(value);
    cmdPos = cmdHistory.length;
    cmdIn.value = '';
    cmdRun(value);
    cmdBox.scrollTop = cmdBox.scrollHeight;
  } else if (e.key === 'ArrowUp' && cmdHistory.length) {
    e.preventDefault();
    cmdPos = Math.max(0, cmdPos - 1);
    cmdIn.value = cmdHistory[cmdPos];
  } else if (e.key === 'ArrowDown' && cmdHistory.length) {
    e.preventDefault();
    cmdPos = Math.min(cmdHistory.length, cmdPos + 1);
    cmdIn.value = cmdHistory[cmdPos] ?? '';
  }
});

cmdBox.addEventListener('click', () => {
  if (!getSelection().toString()) cmdIn.focus();
});

const routes = { contact: 'contact', services: 'services', pricing: 'pricing', references: 'references', blog: 'blog' };

document.addEventListener('click', (e) => {
  const a = e.target.closest('.prose a[href^="/"]');
  if (!a) return;
  e.preventDefault();
  const href = a.getAttribute('href');
  if (href.startsWith('/#')) {
    open(href.slice(2));
    return;
  }
  const [first, second] = href.split('/').filter(Boolean);
  if (first === 'blog' && second) open(`post-${second}`);
  else if (routes[first]) open(routes[first]);
});

let audio;
const chime = () => {
  audio ??= new AudioContext();
  [392, 523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const t = audio.currentTime + i * 0.18;
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.15, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 1.5);
  });
};
document.addEventListener('click', chime, { once: true });
off.addEventListener('click', chime);

const wiz = $('[data-wizard]');
const wizData = JSON.parse($('#wizard-data').textContent);
const wizSteps = $$('[data-step]', wiz);
const wizResult = $('[data-result]', wiz);
const wizBack = $('[data-back]', wiz);
const wizNext = $('[data-next]', wiz);
const heads = [
  ['What happened?', 'Select the device that is giving you trouble.'],
  ['What exactly is going on?', 'Tick everything that applies.'],
  ['Possible causes', 'An indicative overview and next steps.'],
];
let step = 0;
let device = null;

const chosen = () => $$('[data-symptoms]:not([hidden]) input:checked', wiz).map((i) => i.value);

const sync = () => {
  wizBack.disabled = step === 0;
  wizNext.textContent = step === 2 ? 'Start over' : 'Next >';
  wizNext.disabled = (step === 0 && !device) || (step === 1 && !chosen().length);
};

const show = (n) => {
  step = n;
  wizSteps.forEach((s, i) => (s.hidden = i !== n));
  $('[data-wiz-title]', wiz).textContent = heads[n][0];
  $('[data-wiz-sub]', wiz).textContent = heads[n][1];
  sync();
};

const build = () => {
  const d = wizData.devices.find((x) => x.id === device);
  const picked = d.symptoms.filter((s) => chosen().includes(s.id));
  const slugs = [...new Set([...picked.map((s) => s.post), d.post])].filter((p) => p && wizData.posts[p]);
  const subject = encodeURIComponent(`Enquiry from the IT Help website: ${d.title}`);
  const body = encodeURIComponent(
    `Device: ${d.title}\nProblems:\n${picked.map((s) => `- ${s.text}`).join('\n')}\n\nWhen it started and what error message appeared:\n`,
  );
  const items = picked
    .map((s) => `<div class="res"><b>${s.text}</b><p>Often it is: ${s.causes}</p><p>Try this: ${s.tip}</p></div>`)
    .join('');
  const posts = slugs.length
    ? `<p>Related articles:</p><ul class="plain">${slugs
        .map((p) => `<li>📄 <button class="link" data-post="${p}">${wizData.posts[p]}</button></li>`)
        .join('')}</ul>`
    : '';
  wizResult.innerHTML = `${items}${posts}<p class="note">This is an indicative overview, not a diagnosis. I can only find the real cause on the actual device.</p><p><a class="xp-btn" href="mailto:${wizData.mail}?subject=${subject}&body=${body}">Send the description by email</a></p>`;
};

const defrag = $('[data-defrag]', wiz);
const dLabel = $('[data-defrag-label]', wiz);
const dBar = $('[data-bar]', wiz);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cells = Array.from({ length: 180 }, () => {
  const c = document.createElement('i');
  $('[data-blocks]', wiz).append(c);
  return c;
});

const analyze = (done) => {
  if (reduceMotion) {
    done();
    return;
  }
  wizSteps.forEach((s) => (s.hidden = true));
  defrag.hidden = false;
  wizBack.disabled = true;
  wizNext.disabled = true;
  const states = ['f', 'u', 'e', 'u'];
  cells.forEach((c) => (c.className = states[Math.floor(Math.random() * states.length)]));
  const start = performance.now();
  const duration = 2400;
  const frame = () => {
    const p = Math.min(1, (performance.now() - start) / duration);
    cells.forEach((c, i) => {
      if (i < p * cells.length && c.className !== 'd') c.className = 'd';
    });
    const pct = Math.round(p * 100);
    dBar.style.width = `${pct}%`;
    dLabel.textContent = `Analysing the device… ${pct}%`;
    if (p < 1) {
      requestAnimationFrame(frame);
    } else {
      defrag.hidden = true;
      done();
    }
  };
  requestAnimationFrame(frame);
};

$$('.tile', wiz).forEach((t) => {
  t.addEventListener('click', () => {
    device = t.dataset.device;
    $$('.tile', wiz).forEach((x) => x.classList.toggle('sel', x === t));
    sync();
  });
});

wiz.addEventListener('change', sync);

wizResult.addEventListener('click', (e) => {
  const b = e.target.closest('[data-post]');
  if (b) open(`post-${b.dataset.post}`);
});

wizNext.addEventListener('click', () => {
  if (step === 2) {
    device = null;
    $$('input', wiz).forEach((i) => (i.checked = false));
    $$('.tile', wiz).forEach((t) => t.classList.remove('sel'));
    show(0);
    return;
  }
  if (step === 0) $$('[data-symptoms]', wiz).forEach((g) => (g.hidden = g.dataset.symptoms !== device));
  if (step === 1) {
    build();
    analyze(() => show(2));
    return;
  }
  show(step + 1);
});

wizBack.addEventListener('click', () => show(step - 1));
$('[data-cancel]', wiz).addEventListener('click', () => close(document.getElementById('wizard')));
show(0);

const startWin = document.getElementById(location.hash.slice(1));
open(startWin?.classList.contains('win') ? startWin.id : 'welcome');
