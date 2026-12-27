/**
 * @name Fun commands
 * @author ModNightMods
 * @version 1.1
 * @description Adds /shrug, /flip, /unflip, /coin, /roll, /8ball and /mock. Try /roll 20.
 */
const pick = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const answers = ['Yes.', 'No.', 'Definitely.', 'Not a chance.', 'Ask again later.', 'Probably.', 'I would not count on it.', 'The moon says yes.'];
const builtIn = ['roll', 'mock', '8ball'];
const commands = {
  shrug: rest => `${rest} ¯\\_(ツ)_/¯`.trim(),
  flip: rest => `${rest} (╯°□°)╯︵ ┻━┻`.trim(),
  unflip: rest => `${rest} ┬─┬ノ( º _ ºノ)`.trim(),
  coin: () => `🪙 flipped a coin: ${pick(2) ? 'heads' : 'tails'}`,
  roll: rest => { const sides = Math.min(Math.max(parseInt(rest) || 6, 2), 1e6); return `🎲 rolled ${pick(sides) + 1} (1-${sides})`; },
  '8ball': rest => `🎱 ${rest ? rest + ' ' : ''}${answers[pick(answers.length)]}`,
  mock: rest => [...rest].map((c, i) => i % 2 ? c.toUpperCase() : c.toLowerCase()).join(''),
};
mc.on('send', text => {
  const m = text.match(/^[\u2062\u2063]*\/(\w+)\s*([^]*)$/);
  // The server has its own /roll, /mock and more when its owner turned them on. Those show that nobody cheated
  if (mc.commands && builtIn.includes(m?.[1])) return text;
  return m && Object.hasOwn(commands, m[1]) ? commands[m[1]](m[2]) : text;
});
