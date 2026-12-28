/**
 * @name Keep drafts
 * @author ModNightMods
 * @version 1.0
 * @description Keeps what you were typing when you switch chats, separately for each person. Drafts are gone when you close the app.
 */
// The app has one private text box and empties it on every switch. Drafts are never written to disk
const GLOBAL = '#general', PRIVATE = '.private form input:not([type=file])';
const drafts = new Map(), key = chat => mc.user + '\n' + chat;
const save = (chat, text) => { if (chat) text ? drafts.set(key(chat), text) : drafts.delete(key(chat)); };
let peer = '';

function restore(box, chat) {
  const text = chat && drafts.get(key(chat));
  if (!text || box.value) return;
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(box, text);
  box.dispatchEvent(new Event('input', { bubbles: true }));
}
// The hint in the box, "Message juniper", says whose chat it is. With a picture attached it says something else
function check(box) {
  if (!box.placeholder.startsWith('Message ')) return;
  const now = box.placeholder.slice(8);
  if (now === peer) return;
  peer = now;
  restore(box, peer);
}
const watcher = new MutationObserver(changes => { for (const c of changes) if (c.target.isConnected) check(c.target); });
mc.each(PRIVATE, box => {
  peer = '';
  watcher.observe(box, { attributeFilter: ['placeholder'] });
  check(box);
});
mc.each('.general form input:not([type=file])', box => restore(box, GLOBAL));

function remember() {
  const box = document.querySelector(PRIVATE), global = document.querySelector('.general form input:not([type=file])');
  if (box) save(peer, box.value);
  if (global) save(GLOBAL, global.value);
}
const events = ['input', 'pointerdown', 'keydown'];
for (const e of events) addEventListener(e, remember, true);
mc.on('send', (text, chat) => save(chat === 'global' ? GLOBAL : peer, ''));
return () => { watcher.disconnect(); for (const e of events) removeEventListener(e, remember, true); };
