/**
 * @name Nicknames and notes
 * @author ModNightMods
 * @version 1.0
 * @description Give people your own names and private notes. Open someone's profile to set them. Only you see them, and they stay on this PC.
 */
const KEY = 'midnightchat.nicknames';
let people = {}; // { name: { nick, note } }
const load = () => { try { people = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} };
load();
const about = name => { const id = name.toLowerCase(); return Object.hasOwn(people, id) ? people[id] : {}; };

/* ---------- Names in the app ---------- */
// The real name stays in the page and is only covered, so the app and other mods still find it
mc.css(`
  /* A box of its own, so that animated name colours cover the nickname too */
  .displayName > span[data-nick] { display: inline-block; font-size: 0 !important; }
  .displayName > span[data-nick]::after { content: attr(data-nick); font-size: var(--mc-nick); }
  .mc-about { display: grid; gap: 12px; margin-top: 18px; padding-top: 4px; border-top: 1px solid color-mix(in srgb, currentColor 15%, transparent); }
  .mc-about label { margin-top: 12px; }
  .mc-about label + label { margin-top: 0; }
  .mc-about :is(input, textarea) { width: 100%; margin: 0; }
  .mc-about textarea { padding: 9px 11px; border: 1px solid color-mix(in srgb, currentColor 25%, transparent); border-radius: 9px; background: #0003; color: inherit; font: inherit; font-weight: 400; resize: vertical; }
  .mc-about small { margin: 0; }
`);
function show() {
  for (const el of document.querySelectorAll('.displayName > span')) {
    const nick = about(el.textContent).nick;
    if (nick) {
      const size = getComputedStyle(el.parentElement).fontSize;
      if (el.dataset.nick !== nick) el.dataset.nick = nick;
      if (el.style.getPropertyValue('--mc-nick') !== size) el.style.setProperty('--mc-nick', size);
      if (el.title !== el.textContent) el.title = el.textContent;
    } else if (el.dataset.nick) clear(el);
  }
}
function clear(el) { delete el.dataset.nick; el.style.removeProperty('--mc-nick'); el.removeAttribute('title'); }
let waiting = 0;
const later = () => { waiting ||= setTimeout(() => { waiting = 0; show(); }, 0); };
const watcher = new MutationObserver(later);
watcher.observe(document.body, { childList: true, subtree: true, characterData: true });

/* ---------- The boxes in someone's profile ---------- */
const box = Object.assign(document.createElement('div'), { className: 'mc-about' });
const field = (label, tag, more) => {
  const row = document.createElement('label'), input = Object.assign(document.createElement(tag), more);
  row.append(label, input);
  box.append(row);
  return input;
};
const nick = field('Nickname', 'input', { maxLength: 40, spellcheck: false }), note = field('Note', 'textarea', { maxLength: 500, rows: 2 });
box.append(Object.assign(document.createElement('small'), { textContent: 'Only you see these.' }));
let who = '';
nick.oninput = note.oninput = () => {
  load(); // the other window may have changed someone else
  const id = who.toLowerCase(), one = { nick: nick.value.trim(), note: note.value };
  const { [id]: old, ...rest } = people;
  people = one.nick || one.note.trim() ? { ...rest, [id]: one } : rest;
  try { localStorage.setItem(KEY, JSON.stringify(people)); } catch { mc.toast('There is no room left to save this'); }
  show();
};
const profile = new MutationObserver(changes => fill(changes[0].target.closest?.('dialog') || document.querySelector('dialog[aria-label="Member profile"]')));
function fill(card) {
  if (!card?.open) return;
  who = card.querySelector(':scope > b')?.textContent || '';
  box.hidden = !who || who === mc.user;
  if (box.hidden) { box.remove(); return; }
  nick.value = about(who).nick || '';
  note.value = about(who).note || '';
  if (card.lastChild !== box) card.append(box); // under what the app shows
}
mc.each('dialog[aria-label="Member profile"]', card => { profile.observe(card, { attributeFilter: ['open'] }); fill(card); });

const other = e => { if (e.key === KEY) { load(); show(); } };
addEventListener('storage', other);
show();
return () => {
  watcher.disconnect();
  profile.disconnect();
  clearTimeout(waiting);
  removeEventListener('storage', other);
  box.remove();
  document.querySelectorAll('.displayName > span[data-nick]').forEach(clear);
};
