/**
 * @name Stay signed in
 * @author ModNightMods
 * @version 1.2
 * @description Signs you in by itself when you open the app. If the server signs you out, a Welcome back page gets you in with one click, or a 4 to 6 digit PIN. Your password is saved on your PC, encrypted.
 */
if (mc.popout) return;
// The app does the saving. Mods only switch it on, and are never handed your login
if (mc.staySignedIn) mc.staySignedIn();
else mc.toast('Stay signed in needs a newer ModNightMods. Open it to update, then click Apply changes.');

const KEY = 'midnightchat.username';
const s = mc.settings({
  name: { label: 'Fill in my username on the sign-in page', value: true },
  password: { label: 'Remember my password on this PC, for the Welcome back page', value: true },
}, remember);
function remember() {
  mc.rememberPassword?.(s.password);
  if (!s.name) localStorage.removeItem(KEY);
  else if (mc.user) localStorage.setItem(KEY, mc.user);
}
remember();
mc.each('.options', remember); // only there while signed in
mc.each('form.login input[name=user]', box => {
  const name = s.name && localStorage.getItem(KEY);
  if (!name || box.value) return;
  box.value = name;
  box.form.querySelector('[name=password]')?.focus();
});
return () => localStorage.removeItem(KEY);
