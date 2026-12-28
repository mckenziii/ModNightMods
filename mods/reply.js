/**
 * @name Quick reply and copy
 * @author ModNightMods
 * @version 1.0
 * @description Point at a message to reply to it or copy it. People without this mod see your reply as "> name: message › your text".
 */
const ROWS = '.post, .private article > :is(.mine, .theirs)', LONGEST = 70;
const QUOTE = /^([\u2062\u2063]*)> ([^:\n]{1,40}): ([^\n]{1,80}?) › /;
mc.format(QUOTE, (all, mark, name, text) => ({ text: `${name}: ${text}`, className: 'mc-quote' }));
mc.css(`
  .mc-quote { display: block; max-width: 520px; margin: 2px 0 3px; padding-left: 9px; border-left: 3px solid var(--accent); overflow: hidden; font-size: .87em; opacity: .75; text-overflow: ellipsis; white-space: nowrap; }
  .mc-actions { position: fixed; z-index: 6; display: flex; gap: 2px; padding: 3px; border: 1px solid #ffffff24; border-radius: 9px; background: #262238; box-shadow: 0 4px 14px #0006; }
  .mc-actions[hidden], .mc-actions [hidden] { display: none; }
  .mc-actions button { padding: 3px 9px; border: 0; border-radius: 6px; background: none; color: #e9e5f7; font: 600 12px system-ui; cursor: pointer; }
  .mc-actions button:hover { background: #ffffff1f; }
`);

// What the message says, without the name line, picture, invisible marks and an earlier quote
function textOf(row, spoiler) {
  const copy = (row.querySelector('.posttext') || row).cloneNode(true);
  for (const el of copy.querySelectorAll(':scope > small, .thumb, .commandStamp, .morse, .mc-quote')) el.remove();
  for (const el of copy.querySelectorAll('.mc-spoiler')) el.textContent = spoiler(el.textContent);
  return copy.textContent.replace(/[\u2062\u2063]/g, '').trim();
}
let row = null;
const bar = document.createElement('div');
bar.className = 'mc-actions';
bar.hidden = true;
const add = (label, use) => {
  const button = Object.assign(document.createElement('button'), { type: 'button', textContent: label });
  button.onclick = () => { if (row?.isConnected) use(row); hide(); };
  bar.append(button);
  return button;
};
const boxFor = from => from.closest('.pane')?.querySelector('form input:not([type=file])');
const replyButton = add('Reply', from => {
  const box = boxFor(from), name = from.querySelector('.displayName')?.textContent;
  if (!box || box.disabled || box.readOnly || !name) return mc.toast('You can\'t reply here right now');
  // A spoiler stays a secret in the quote, and › marks where the quote ends
  let said = textOf(from, () => '[spoiler]').replace(/\s+/g, ' ').replaceAll('›', '>') || 'picture';
  if (said.length > LONGEST) said = [...said].slice(0, LONGEST - 1).join('').trimEnd() + '…';
  const text = `> ${name}: ${said} › ${box.value.replace(QUOTE, '')}`;
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(box, text);
  box.dispatchEvent(new Event('input', { bubbles: true }));
  box.focus({ preventScroll: true });
  box.setSelectionRange(text.length, text.length);
});
const copyButton = add('Copy', from => navigator.clipboard.writeText(textOf(from, text => text)).then(() => mc.toast('Copied'), () => mc.toast('The message could not be copied')));
document.body.append(bar);

function hide() { row = null; bar.hidden = true; }
function over(e) {
  if (bar.contains(e.target)) return;
  const next = e.target.closest?.(ROWS);
  if (!next) return hide();
  if (next === row) return;
  row = next;
  replyButton.hidden = !boxFor(row);
  copyButton.hidden = !textOf(row, text => text);
  bar.hidden = replyButton.hidden && copyButton.hidden;
  const at = row.getBoundingClientRect(), top = row.parentElement.getBoundingClientRect().top;
  bar.style.top = Math.max(top + 2, at.top - 14) + 'px';
  bar.style.right = innerWidth - at.right + 12 + 'px';
}
addEventListener('pointerover', over);
addEventListener('scroll', hide, true);
document.documentElement.addEventListener('pointerleave', hide);
return () => {
  bar.remove();
  removeEventListener('pointerover', over);
  removeEventListener('scroll', hide, true);
  document.documentElement.removeEventListener('pointerleave', hide);
};
