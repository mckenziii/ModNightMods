/**
 * @name Privacy blur
 * @author Midnight Mods
 * @version 1.0
 * @description Blurs your chats when you click away from the window, so nobody reads over your shoulder.
 */
const s = mc.settings({ always: { label: 'Always blur, and show only the message I point at', value: false } }, update);
mc.css(`
  .mc-hide :is(.post, .private article > :is(.mine, .theirs)) { filter: blur(7px); }
  .mc-peek :is(.post, .private article > :is(.mine, .theirs)):hover { filter: none; }
`);
const root = document.documentElement;
function update() {
  root.classList.toggle('mc-hide', s.always || !document.hasFocus());
  root.classList.toggle('mc-peek', s.always);
}
addEventListener('focus', update);
addEventListener('blur', update);
update();
return () => {
  removeEventListener('focus', update);
  removeEventListener('blur', update);
  root.classList.remove('mc-hide', 'mc-peek');
};
