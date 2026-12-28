/**
 * @name Focus mode
 * @author ModNightMods
 * @version 1.0
 * @description Adds a button that hides the lists of people, so you only see the chat. Ctrl+Shift+F works too.
 */
const s = mc.settings({ on: { label: 'Hide the lists', value: false } }, apply);
const rename = mc.button('', flip);
const root = document.documentElement;
// Small windows show one list or chat at a time, so there is nothing to hide there
mc.css(`@media (min-width: 741px) {
  .mc-focus .people { display: none !important; }
  .mc-focus .workspace .pane { grid-column: 1 / -1 !important; }
}
@media (max-width: 740px) { .mcbuttons button[title="Focus mode"] { display: none; } }`);
function flip() { s.on = !s.on; }
function apply() {
  root.classList.toggle('mc-focus', s.on);
  rename(s.on ? 'Show lists' : 'Focus');
}
const keys = e => { if (e.ctrlKey && e.shiftKey && !e.altKey && e.code === 'KeyF') { e.preventDefault(); flip(); } };
addEventListener('keydown', keys);
apply();
return () => { removeEventListener('keydown', keys); root.classList.remove('mc-focus'); };
