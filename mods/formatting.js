/**
 * @name Text formatting
 * @author Midnight Mods
 * @version 1.0
 * @description Shows **bold**, *italic*, ~~strike~~, `code` and ||spoilers||. People without this mod see the symbols.
 */
mc.format(/`([^`\n]+)`/, (all, text) => ({ tag: 'code', text }));
mc.format(/\|\|(.+?)\|\|/, (all, text) => ({ text, className: 'mc-spoiler', title: 'Click to show', onClick: e => { e.currentTarget.dataset.open = ''; } }));
mc.format(/\*\*(.+?)\*\*/, (all, text) => ({ tag: 'strong', text }));
mc.format(/~~(.+?)~~/, (all, text) => ({ tag: 's', text }));
mc.format(/\*([^\s*][^*\n]*)\*/, (all, text) => ({ tag: 'em', text }));
mc.css(`
  .pane :is(strong, em, s, code) { color: inherit; font-size: inherit; }
  .pane code { padding: 1px 5px; border-radius: 5px; background: #ffffff1f; font: .9em Consolas, monospace; }
  .mc-spoiler { border-radius: 4px; cursor: pointer; }
  .mc-spoiler:not([data-open]) { background: #77738c; color: transparent; text-shadow: none; user-select: none; }
`);
