/**
 * @name Old and new look
 * @author Midnight Mods
 * @version 1.0
 * @description Adds a button to switch between the original MidnightChat look and the new one. Ctrl+Shift+U works too.
 */
if (mc.popout) return;
const s = mc.settings({ old: { label: 'Use the old look', value: false } }, apply);
const rename = mc.button('', flip);
function flip() { s.old = !s.old; }
function apply() {
  mc.oldLook(s.old);
  rename(s.old ? 'New look' : 'Old look');
}
const keys = e => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyU') { e.preventDefault(); flip(); } };
addEventListener('keydown', keys);
apply();
return () => { removeEventListener('keydown', keys); mc.oldLook(false); };
