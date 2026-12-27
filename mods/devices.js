/**
 * @name Device badges
 * @author ModNightMods
 * @version 1.1
 * @description Shows who is on the app. Works between people who have this mod: it adds an invisible mark to messages you send.
 */
// The server doesn't say what anyone is using, so the mark is the only clue. Someone whose latest message
// has no mark is on the website, or on the app without this mod.
const MARK = '\u2063\u2062\u2063', KEY = 'midnightchat.devices';
const s = mc.settings({ share: { label: 'Show others I am on the app', value: true } });
let known = {};
const load = () => { try { known = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} };
load();

mc.on('send', text => {
  // Morse code stops being readable with anything added to it
  const morse = text.split('\n').some(line => /^[\s.\-/·−–—]+$/.test(line));
  // and a slash command has to start with the slash
  return s.share && !morse && !text.startsWith('/') && text.length < 1990 ? MARK + text : text;
});
function note(m) {
  if (known[m.from]?.sent > m.sent) return;
  known[m.from] = { sent: m.sent, app: m.text.includes(MARK) };
  clearTimeout(note.timer);
  note.timer = setTimeout(() => { localStorage.setItem(KEY, JSON.stringify(known)); show(); }, 50);
}
mc.on('message', note);
mc.on('history', note);

const nameIn = row => row.querySelector(':scope > span:last-child')?.firstChild?.textContent;
function badge(row) {
  const name = nameIn(row), info = known[name];
  const label = name && name === mc.user ? 'App' : info ? info.app ? 'App' : 'Web or old app' : '';
  for (const el of [row, ...row.querySelectorAll('span, small')]) label ? el.dataset.device = label : delete el.dataset.device;
}
const show = () => document.querySelectorAll('.person').forEach(badge);
mc.each('.person', badge);
const follow = e => { if (e.key === KEY) { load(); show(); } };
addEventListener('storage', follow);
mc.css(`
  .person[data-device]:not([data-new=true]):has(.here) > span:last-child > small::after { content: " · " attr(data-device); }
  .person[data-device]:has(.here) > span:last-child:not(:has(small))::after { content: attr(data-device); display: block; color: color-mix(in srgb, currentColor 66%, transparent); font-size: 12px; font-weight: 400; line-height: 1.3; }
`);
return () => {
  removeEventListener('storage', follow);
  document.querySelectorAll('.person [data-device], .person').forEach(el => delete el.dataset.device);
};
