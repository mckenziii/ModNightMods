/**
 * @name Clickable links
 * @author ModNightMods
 * @version 1.0
 * @description Click a link in a message to copy it, ready to paste in your browser.
 */
// Links inside `code` and ||spoilers|| stay as they are, so those keep working. A full stop after a link isn't part of it
mc.format(/(?<![`*~|\p{L}\p{N}])(?:(?<!\|\|[^|]*)|(?![^|]*\|\|))(?:(?<!`[^`\n]*)|(?![^`\n]*`))https?:\/\/(?:\([^\s()<>]*\)|[^\s()<>"`])*(?:\([^\s()<>]*\)|[^\s()<>"`.,;:!?'\]}*~|])/iu, link => ({
  text: link, className: 'mc-link', title: 'Click to copy',
  onClick: () => navigator.clipboard.writeText(link).then(() => mc.toast('Link copied'), () => mc.toast('The link could not be copied')),
}));
mc.css(`
  .mc-link { color: var(--lit, var(--accent)); text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 45%, transparent); text-underline-offset: 2px; cursor: pointer; }
  .mc-link:hover { text-decoration-color: currentColor; }
`);
