/**
 * @name Emoji shortcuts
 * @author Midnight Mods
 * @version 1.0
 * @description Type :fire: or :skull: and it sends the emoji. Messages with only emoji show up big.
 */
const s = mc.settings({ big: { label: 'Show emoji-only messages big', value: true } });
const list = {
  smile: '😄', joy: '😂', sob: '😭', skull: '💀', fire: '🔥', heart: '❤️', broken_heart: '💔', thumbsup: '👍', thumbsdown: '👎', wave: '👋',
  clap: '👏', pray: '🙏', eyes: '👀', thinking: '🤔', sunglasses: '😎', wink: '😉', cry: '😢', angry: '😠', scream: '😱', sleeping: '😴',
  party: '🥳', tada: '🎉', rocket: '🚀', star: '⭐', moon: '🌙', sun: '☀️', snowflake: '❄️', tree: '🎄', gift: '🎁', pizza: '🍕',
  coffee: '☕', cat: '🐱', dog: '🐶', ghost: '👻', clown: '🤡', robot: '🤖', check: '✅', x: '❌', warning: '⚠️', hundred: '💯',
};
mc.on('send', text => text.replace(/:(\w+):/g, (all, name) => Object.hasOwn(list, name) ? list[name] : all));
// The device badge mod's invisible mark may come first
mc.format(/^[\u2062\u2063\s]*((?:\p{Extended_Pictographic}[\p{Emoji_Modifier}\uFE0F\u200D]*\s*){1,8})$/u, (all, text) => s.big ? { text, className: 'mc-big' } : null);
mc.css('.mc-big { display: inline-block; font-size: 2.6em; line-height: 1.25; }');
