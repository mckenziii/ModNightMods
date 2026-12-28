/**
 * @name Find in chat
 * @author ModNightMods
 * @version 1.0
 * @description Ctrl+F searches the open chat. Enter goes to the next match, and Load older looks further back.
 */
const ROWS = '.post .posttext, .private article > :is(.mine, .theirs)', SKIP = '.thumb, .commandStamp, .private article > * > small, .mc-spoiler:not([data-open])';
let bar, input, count, older, timer, found = [], at = 0, seen = '';
const pane = () => [...document.querySelectorAll('.pane')].find(p => p.querySelector('article, .feed') && p.checkVisibility());
const olderIn = p => p?.querySelector(':is(article, .feed) > button');

// A match can run across bold or coloured parts, so search the whole message and then find where its letters are
function matches(row, pattern) {
  const parts = [], walk = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
  let text = '';
  while (walk.nextNode()) if (!walk.currentNode.parentElement.closest(SKIP)) { parts.push({ node: walk.currentNode, from: text.length }); text += walk.currentNode.data; }
  const place = i => { const part = parts.findLast(p => p.from <= i); return [part.node, i - part.from]; };
  return [...text.matchAll(pattern)].map(m => {
    const range = new Range(), [end, to] = place(m.index + m[0].length - 1);
    range.setStart(...place(m.index));
    range.setEnd(end, to + 1);
    return range;
  });
}
function paint(scroll) {
  CSS.highlights.set('mc-find', new Highlight(...found));
  const now = found[at];
  CSS.highlights.set('mc-find-now', Object.assign(new Highlight(...(now ? [now] : [])), { priority: 1 }));
  count.textContent = input.value.trim() ? found.length ? `${at + 1} of ${found.length}` : 'No matches' : '';
  if (scroll) now?.startContainer.parentElement?.scrollIntoView({ block: 'center' });
}
// `keep`: messages were added or the chat changed, so stay at the same match if it is still there
function search(keep) {
  const here = pane(), text = input.value.trim(), old = found[at];
  older.hidden = !olderIn(here);
  const pattern = new RegExp(text.replace(/[\\^$.*+?()[\]{}|\/-]/g, '\\$&'), 'giu');
  found = !text || !here ? [] : [...here.querySelectorAll(ROWS)].filter(row => row.checkVisibility()).flatMap(row => matches(row, pattern));
  const same = keep && old ? found.findIndex(r => r.startContainer === old.startContainer && r.startOffset === old.startOffset) : -1;
  at = same >= 0 ? same : Math.max(0, found.length - 1); // the newest one first
  paint(!keep || same < 0);
}
const look = () => { const p = pane(); return p ? p.className + document.querySelector('.buddies [aria-current=true]')?.ariaLabel + [...p.querySelectorAll(ROWS)].length + (p.querySelector(ROWS)?.textContent ?? '') + !!olderIn(p)?.disabled : ''; };
const go = by => { if (found.length) { at = (at + by + found.length) % found.length; paint(true); } };

function open() {
  const main = document.querySelector('main.workspace');
  if (!main || !pane()) return;
  if (!bar) {
    bar = Object.assign(document.createElement('div'), { className: 'mc-find' });
    bar.setAttribute('role', 'search');
    input = Object.assign(document.createElement('input'), { placeholder: 'Find in this chat', spellcheck: false, oninput: () => search() });
    input.setAttribute('aria-label', 'Find in this chat');
    input.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(e.shiftKey ? 1 : -1); } };
    count = document.createElement('span');
    count.setAttribute('role', 'status');
    const button = (label, title, onclick) => { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label, title, onclick }); b.setAttribute('aria-label', title); return b; };
    older = button('Load older', 'Load older messages', () => olderIn(pane())?.click());
    bar.append(input, count, older, button('↑', 'Older match (Enter)', () => go(-1)), button('↓', 'Newer match (Shift+Enter)', () => go(1)), button('✕', 'Close (Esc)', close));
    main.append(bar);
    timer = setInterval(() => {
      if (!bar.isConnected) return close(); // signed out
      const now = look();
      if (now !== seen) { seen = now; search(true); }
    }, 300);
  }
  seen = look();
  input.focus();
  input.select();
  search();
}
function close() {
  clearInterval(timer);
  bar?.remove();
  bar = null;
  found = [];
  CSS.highlights.delete('mc-find');
  CSS.highlights.delete('mc-find-now');
  pane()?.querySelector('form input:not([type=file])')?.focus({ preventScroll: true });
}
mc.css(`
  ::highlight(mc-find) { background: #ffd16666; }
  ::highlight(mc-find-now) { background: #ffb703; color: #1c1300; }
  .mc-find { position: fixed; z-index: 7; top: 66px; right: 24px; display: flex; align-items: center; gap: 4px; max-width: calc(100vw - 32px); padding: 6px; border: 1px solid #ffffff24; border-radius: 11px; background: #262238; color: #e9e5f7; box-shadow: 0 8px 26px #0008; font-size: 13px; }
  .mc-find input { width: 200px; min-width: 60px; margin: 0; padding: 6px 9px; border: 0; border-radius: 7px; background: #0004; color: inherit; font-size: 14px; }
  .mc-find span { min-width: 74px; text-align: center; white-space: nowrap; }
  .mc-find button { padding: 5px 9px; border: 0; border-radius: 7px; background: none; color: inherit; font-size: 13px; white-space: nowrap; }
  .mc-find button:hover { background: #ffffff1f; }
  .mc-find [hidden] { display: none; }
`);
function keys(e) {
  if (e.ctrlKey && !e.altKey && !e.shiftKey && e.code === 'KeyF' && !document.querySelector('dialog[open]')) { e.preventDefault(); open(); }
  else if (e.key === 'Escape' && bar && !document.querySelector('dialog[open]')) { e.preventDefault(); close(); }
}
addEventListener('keydown', keys);
return () => { removeEventListener('keydown', keys); if (bar) close(); };
