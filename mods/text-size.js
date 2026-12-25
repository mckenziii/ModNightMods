/**
 * @name Text size
 * @author Midnight Mods
 * @version 1.0
 * @description Makes messages bigger or smaller, and lets you pick the font.
 */
const fonts = { Normal: '', Rounded: '"Segoe UI Variable Display", Nunito, "Arial Rounded MT Bold"', Serif: 'Georgia, serif', Typewriter: '"Cascadia Mono", Consolas, monospace', Handwriting: '"Segoe Print", "Comic Sans MS"' };
const s = mc.settings({ size: { label: 'Size', value: 15, min: 11, max: 26 }, font: { label: 'Font', value: 'Normal', options: Object.keys(fonts) } }, update);
const style = mc.css('');
function update() {
  style(`.post, .private article > :is(.mine, .theirs) { font-size: ${s.size}px !important; ${fonts[s.font] ? `font-family: ${fonts[s.font]} !important;` : ''} }`);
}
update();
