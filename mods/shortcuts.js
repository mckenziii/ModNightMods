/**
 * @name Keyboard shortcuts
 * @author ModNightMods
 * @version 1.0
 * @description Ctrl+K jumps to a person or chat. Alt+↑ and Alt+↓ switch chats. ↑ in an empty text box brings back what you sent before.
 */
const wait = use => setTimeout(use, 60); // until the app has drawn the chat
const showing = selector => [...document.querySelectorAll(selector)].find(el => el.checkVisibility());
const typeHere = global => wait(() => showing(`${global ? '.general' : '.private'} form input:not([type=file])`)?.focus());
const onGlobal = () => ['general', 'members'].includes(document.querySelector('main')?.dataset.tab);
const nameOf = (el, before) => el.getAttribute('aria-label').slice(before.length);

function chats() {
  const people = [...document.querySelectorAll('.buddies .person')].map(el => ({
    name: nameOf(el, 'Chat with '), nick: el.querySelector('[data-nick]')?.dataset.nick, hint: el.dataset.new === 'true' ? 'New message' : 'Private chat',
    isNew: el.dataset.new === 'true', here: !onGlobal() && el.ariaCurrent === 'true', open: () => { el.click(); typeHere(false); },
  }));
  const tab = document.querySelector('.switcher button:nth-child(3)');
  return tab ? [{ name: 'Global chat', hint: 'Everyone', here: onGlobal(), open: () => { tab.click(); typeHere(true); } }, ...people] : [];
}
function step(by) {
  const all = chats();
  if (all.length) all[(Math.max(0, all.findIndex(c => c.here)) + by + all.length) % all.length].open();
}

/* ---------- Ctrl+K ---------- */
let finder;
function find() {
  if (finder) return finder.close();
  const all = chats(), main = document.querySelector('main.workspace');
  if (!main || !all.length || document.querySelector('dialog[open]')) return;
  const known = new Set(all.map(c => c.name));
  for (const el of document.querySelectorAll('.members .person')) {
    const name = nameOf(el, 'Profile of ');
    if (!known.has(name) && name !== mc.user) all.push({ name, nick: el.querySelector('[data-nick]')?.dataset.nick, hint: 'Profile', open: () => el.click() });
  }
  finder = Object.assign(document.createElement('dialog'), { className: 'mc-finder' });
  finder.setAttribute('aria-label', 'Jump to a chat');
  const input = Object.assign(document.createElement('input'), { placeholder: 'Jump to…', spellcheck: false });
  input.setAttribute('aria-label', 'Name');
  const list = document.createElement('div');
  finder.append(input, list);
  let shown = [], at = 0;
  const go = chat => { finder.close(); chat?.open(); };
  function draw() {
    const text = input.value.trim().toLowerCase();
    const score = c => Math.min(...[c.name, c.nick].filter(Boolean).map(n => { const i = n.toLowerCase().indexOf(text); return i < 0 ? 9 : i ? 1 : 0; }));
    shown = all.filter(c => score(c) < 9).sort((a, b) => score(a) - score(b) || !!b.isNew - !!a.isNew).slice(0, 9);
    at = Math.min(at, Math.max(0, shown.length - 1));
    list.replaceChildren(...shown.map((c, i) => {
      const row = Object.assign(document.createElement('button'), { type: 'button', tabIndex: -1, onclick: () => go(c) });
      row.append(Object.assign(document.createElement('b'), { textContent: c.nick ? `${c.nick} (${c.name})` : c.name }), Object.assign(document.createElement('small'), { textContent: c.hint }));
      row.toggleAttribute('data-on', i === at);
      return row;
    }));
    if (!shown.length) list.textContent = 'Nobody found';
  }
  input.oninput = () => { at = 0; draw(); };
  input.onkeydown = e => {
    if (e.isComposing) return;
    if (e.key === 'Enter') { e.preventDefault(); go(shown[at]); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % (shown.length || 1); draw(); }
  };
  finder.onclick = e => { if (e.target === finder) finder.close(); };
  finder.onclose = () => { finder?.remove(); finder = null; };
  main.append(finder);
  draw();
  finder.showModal();
  input.focus();
}
mc.css(`
  .mc-finder { width: min(440px, 92vw); margin-top: 14vh; padding: 10px; }
  .mc-finder input { width: 100%; margin: 0; padding: 11px 12px; font-size: 16px; }
  .mc-finder > div { display: grid; gap: 2px; margin-top: 8px; padding: 2px; }
  .mc-finder button { display: flex; align-items: center; justify-content: space-between; gap: 14px; width: 100%; padding: 9px 12px; border: 0; border-radius: 9px; background: none; color: inherit; text-align: left; }
  .mc-finder button:is([data-on], :hover) { background: color-mix(in srgb, currentColor 13%, transparent); }
  .mc-finder b { overflow: hidden; text-overflow: ellipsis; }
  .mc-finder small { flex: none; margin: 0; }
`);

/* ---------- What you sent before, kept for each chat until the app closes ---------- */
const sent = new Map();
let at = -1, recalled = '';
const chatOf = box => mc.user + '\n' + (box.closest('.general') ? '#general' : document.querySelector('.buddies .person[aria-current=true]')?.ariaLabel || '');
const isBox = el => el?.matches?.('.pane form input:not([type=file])');
function note(e) {
  const box = e.target.querySelector?.('input:not([type=file])');
  if (!isBox(box) || !box.value.trim()) return;
  const before = sent.get(chatOf(box)) || [];
  if (before[0] !== box.value) sent.set(chatOf(box), [box.value, ...before].slice(0, 30));
  at = -1;
}
function recall(e) {
  const box = e.target, before = sent.get(chatOf(box));
  if (box.readOnly || !before) return;
  if (!box.value) at = -1;
  else if (at < 0 || box.value !== recalled) return;
  const next = at + (e.key === 'ArrowUp' ? 1 : -1);
  if (next >= before.length || next < -1) return;
  e.preventDefault();
  at = next;
  recalled = at < 0 ? '' : before[at];
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(box, recalled);
  box.dispatchEvent(new Event('input', { bubbles: true }));
  box.setSelectionRange(recalled.length, recalled.length);
}

function keys(e) {
  if (e.isComposing || e.metaKey) return;
  const arrow = e.key === 'ArrowUp' || e.key === 'ArrowDown';
  if (e.ctrlKey && !e.altKey && !e.shiftKey && e.code === 'KeyK' && !mc.popout) { e.preventDefault(); find(); }
  else if (arrow && e.altKey && !e.ctrlKey && !e.shiftKey && !mc.popout) {
    if (document.querySelector('dialog[open]')) return;
    e.preventDefault();
    step(e.key === 'ArrowUp' ? -1 : 1);
  } else if (arrow && !e.altKey && !e.ctrlKey && !e.shiftKey && isBox(e.target)) recall(e);
}
addEventListener('keydown', keys);
addEventListener('submit', note, true);
return () => { finder?.close(); removeEventListener('keydown', keys); removeEventListener('submit', note, true); };
