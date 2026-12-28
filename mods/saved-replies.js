/**
 * @name Saved replies
 * @author ModNightMods
 * @version 1.0
 * @description Type ;brb and it sends "be right back". Make your own in Settings.
 */
const s = mc.settings({ list: { label: 'Your replies: a short word, = and the full text. Put | or a new line between them', value: 'brb = be right back | omw = on my way | gn = good night, sleep well', lines: 5 } });
function replies() {
  const all = new Map();
  for (const line of s.list.split(/[\n|]/)) {
    const m = line.match(/^\s*;?([\p{L}\p{N}_-]+)\s*=\s*(.*\S)/u);
    if (m) all.set(m[1].toLowerCase(), m[2]);
  }
  return all;
}
mc.on('send', text => {
  if (!text.includes(';')) return;
  const all = replies();
  // Only whole words, so ;) and "this;that" stay as they are. The device badge mod's invisible mark may come first
  return text.replace(/(?<![^\s\u2062\u2063]);([\p{L}\p{N}_-]+)(?![^\s.,!?])/gu, (word, name) => all.get(name.toLowerCase()) ?? word);
});
