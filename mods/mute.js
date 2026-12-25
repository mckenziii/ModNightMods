/**
 * @name Mute people
 * @author Midnight Mods
 * @version 1.0
 * @description Hides someone's messages in global chat, just for you. They aren't told.
 */
const s = mc.settings({ names: { label: 'Names (commas between them)', value: '' } }, update);
function check(post) {
  const name = post.querySelector('b')?.firstChild?.nodeValue?.toLowerCase();
  post.toggleAttribute('data-muted', !!name && s.names.toLowerCase().split(',').some(n => n.trim() === name));
}
function update() { document.querySelectorAll('.post').forEach(check); }
mc.css('.post[data-muted] { display: none !important; }');
mc.each('.post', check);
return () => document.querySelectorAll('.post').forEach(post => post.removeAttribute('data-muted'));
