'use strict';

// Use cents and hundredths of one percent so a precise threshold never gains an order.
function toUnits(raw, maxUnits) {
  const value = raw.trim().replace(/[\u00a0\u202f ](?=\d{3}(?:[ ,.\u00a0\u202f]|$))/g, '');
  const match = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(value);
  if (!match) return null;
  const units = BigInt(match[1]) * 100n + BigInt((match[2] || '').padEnd(2, '0'));
  return units > maxUnits ? null : units;
}

function impact(price, cost, rate) {
  const p = toUnits(price, 9999999999n);
  const c = toUnits(cost, 9999999999n);
  const r = toUnits(rate, 10000n);
  if (p === null || p === 0n) return {error:'price'};
  if (c === null) return {error:'cost'};
  if (r === null) return {error:'discount'};
  const before = p - c;
  // A transaction is priced to the nearest ban.
  const after = (p * (10000n - r) + 5000n) / 10000n - c;
  if (before <= 0n) return {state:'base', before, after};
  if (after <= 0n) return {state:'loss', before, after};
  const orders = (10n * before + after - 1n) / after;
  const percentage = 100 * Number(before - after) / Number(after);
  return {state:before === after ? 'same' : 'more', before, after, orders, percentage};
}

function initCalculator() {
  const byId = id => document.getElementById(id);
  const fields = ['price','cost','discount'].map(byId);
  const original = fields.map(i => i.defaultValue);
  const format = new Intl.NumberFormat('ro-MD',{maximumFractionDigits:2});
  const money = cents => format.format(Number(cents) / 100) + (cents === 100n ? ' leu' : ' lei');
  const advice = {
    price:'Introdu un preț mai mare de zero, de până la 99 999 999,99 lei.',
    cost:'Introdu costul variabil de la 0 la 99 999 999,99 lei.',
    discount:'Introdu o reducere între 0 și 100%.'
  };
  function calculate() {
    const v = impact(...fields.map(i => i.value));
    fields.forEach(i => {
      const invalid = i.id === v.error;
      i.setAttribute('aria-invalid', String(invalid));
      if (invalid) i.setAttribute('aria-describedby','result meaning');
      else i.removeAttribute('aria-describedby');
    });
    byId('bars').hidden = v.state !== 'more' && v.state !== 'same';
    const headline = byId('result');
    const note = byId('meaning');
    headline.classList.toggle('message', byId('bars').hidden);
    if (v.error) {
      headline.textContent = advice[v.error];
      note.textContent = 'Folosește cifre și cel mult două zecimale, cu virgulă sau punct.';
      return;
    }
    if (v.state === 'base') {
      headline.textContent = 'Verifică mai întâi prețul inițial.';
      note.textContent = v.before === 0n ? 'La prețul inițial acoperi doar costul variabil.' :
        'Chiar și fără reducere, costul variabil depășește prețul cu ' + money(-v.before) + ' pe comandă.';
      return;
    }
    if (v.state === 'loss') {
      headline.textContent = 'Mai multe comenzi nu pot acoperi diferența.';
      note.textContent = v.after === 0n ? 'După reducere acoperi doar costul variabil al fiecărei comenzi.' :
        'La prețul redus pierzi ' + money(-v.after) + ' pe comandă, înainte de cheltuielile fixe.';
      return;
    }
    byId('before').textContent = money(v.before);
    byId('after').textContent = money(v.after);
    byId('ratio').style.width = 100 * Number(v.after) / Number(v.before) + '%';
    if (v.state === 'same') {
      headline.textContent = '0%';
      note.textContent = 'La rotunjirea în bani, prețul rămâne același. Îți ajung tot 10 comenzi.';
      return;
    }
    const pct = v.percentage;
    headline.textContent = pct < 0.01 ? 'Sub 0,01%' : '+' + format.format(pct) + '%';
    const unit = v.orders % 100n < 20n && v.orders % 100n > 0n ? ' comenzi' : ' de comenzi';
    note.textContent = 'În loc de 10 comenzi, ai nevoie de ' + format.format(v.orders) + unit +
      ' ca să-ți rămână cel puțin ' + money(10n * v.before) + ' după costurile variabile.';
  }
  byId('fields').addEventListener('input', calculate);
  byId('reset').addEventListener('click', () => {
    fields.forEach((field, i) => {field.value = original[i];});
    calculate();
  });
  calculate();
  byId('fields').hidden = false;
  byId('reset').hidden = false;
}

function initNavigation() {
  const toggle = document.querySelector('#menu');
  const header = document.querySelector('.masthead');
  const mobile = window.matchMedia('(max-width:62rem)');
  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Închide meniul' : 'Deschide meniul');
  }
  document.querySelectorAll('[data-open]').forEach(link => {
    link.addEventListener('click', () => {
      const details = document.getElementById(link.dataset.open);
      if (details) details.open = true;
    });
  });
  toggle.hidden = false;
  toggle.addEventListener('click', () => menu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => {
    if (!header.contains(e.target) || e.target.closest('a')) menu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      menu(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', e => {if (!header.contains(e.target)) menu(false);});
  mobile.addEventListener('change', () => menu(false));
  const links = Array.from(document.querySelectorAll('#nav a'));
  const destinations = links.map(a => document.querySelector(a.hash));
  function highlight() {
    const top = header.getBoundingClientRect().bottom + 28;
    const current = destinations.findIndex(s => {
      const rect = s.getBoundingClientRect();
      return rect.top <= top && rect.bottom > top;
    });
    links.forEach((link, i) => {
      if (current === i) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll',highlight,{passive:true});
  window.addEventListener('resize',highlight);
  highlight();
}

// The copyright dates record the published editions, not the visitor's calendar.
function formatReleaseYears(firstYear, lastYear) {
  if (!/^\d{4}$/.test(firstYear) || !/^\d{4}$/.test(lastYear) || Number(lastYear) < Number(firstYear)) return null;
  return firstYear === lastYear ? firstYear : firstYear + '–' + lastYear;
}

function initReleaseYear() {
  const year = document.getElementById('year');
  const formatted = formatReleaseYears(year.dataset.firstYear, year.dataset.lastReleaseYear);
  if (formatted !== null) year.textContent = formatted;
}

function initContact() {
  const get = id => document.getElementById(id);
  const address = get('address').textContent.trim();
  const defaultMail = get('send-email').getAttribute('href');
  const draftNote = get('draft-note');
  const instruction = draftNote.textContent;
  const feedback = get('feedback');
  const draft = get('draft');
  const suggestion = get('draft-text');
  function setDraft(link) {
    draft.hidden = !link;
    draftNote.textContent = instruction;
    feedback.textContent = '';
    get('send-email').href = defaultMail;
    if (!link) return;
    const problem = link.dataset.question || link.closest('details').querySelector('summary').textContent.trim();
    const body = 'Salut, Rubin! ' + problem + ' Putem discuta despre asta?';
    const subject = 'Rubin GP | Site | ' + link.dataset.topic;
    suggestion.textContent = body;
    get('send-email').href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  document.querySelectorAll('a[href="#contact"]').forEach(link => {
    link.addEventListener('click', () => setDraft(link.dataset.topic ? link : null));
  });
  get('clear').addEventListener('click', () => {
    setDraft(null);
    document.querySelector('.channels a').focus({preventScroll:true});
  });
  async function copy(node, ok, hint, status = feedback) {
    try {
      await navigator.clipboard.writeText(node.textContent.trim());
      status.textContent = ok;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = hint;
    }
  }
  get('copy-email').hidden = false;
  get('copy-email').addEventListener('click', () => copy(get('address'),'Adresa a fost copiată.','Adresa este selectată. Folosește opțiunea „Copiază”.'));
  get('copy-text').addEventListener('click', () => copy(suggestion,'Mesaj copiat. Îl poți lipi în conversație.','Textul este selectat. Folosește opțiunea „Copiază”.',draftNote));
}

if (typeof document !== 'undefined') {
  initReleaseYear();
  initNavigation();
  initContact();
  initCalculator();
}
