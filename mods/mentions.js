/**
 * @name Mentions
 * @author ModNightMods
 * @version 1.1
 * @description Lights up messages with @yourname, or any words you choose. Double-click a name to mention that person.
 */
const s = mc.settings({ words: { label: 'Also light up (commas between words)', value: '' } });
const mark = text => ({ tag: 'mark', text, className: 'mc-mention' });
mc.format(/@([\w.-]*\w)/, (all, name) => mc.user && name.toLowerCase() === mc.user.toLowerCase() ? mark(all) : null);
mc.format(/[\p{L}\p{N}_'-]+/u, word => s.words.toLowerCase().split(',').some(w => w.trim() === word.toLowerCase()) ? mark(word) : null);
mc.css(`
  .mc-mention { padding: 0 4px; border-radius: 5px; background: var(--fill, #7140cc); color: #fff; font-weight: 600; }
  :is(.post, .theirs):has(.mc-mention) { background: color-mix(in srgb, var(--accent) 16%, transparent) !important; box-shadow: inset 3px 0 var(--accent); }
`);
const mention = e => {
  const name = e.target.closest?.('.pane .who b, .post b')?.firstChild?.textContent;
  if (name) mc.type('@' + name + ' ');
};
document.addEventListener('dblclick', mention);
return () => document.removeEventListener('dblclick', mention);
