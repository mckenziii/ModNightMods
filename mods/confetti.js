/**
 * @name Confetti
 * @author Midnight Mods
 * @version 1.0
 * @description Throws confetti when someone says congrats, happy birthday, merry christmas or happy new year.
 */
const s = mc.settings({ words: { label: 'Words that set it off', value: 'congrats, congratulations, happy birthday, merry christmas, happy new year' } });
const colours = ['#ff5d8f', '#ffd166', '#5ce1c5', '#8f7bff', '#5db8ff'];
let canvas, frame;
function stop() {
  cancelAnimationFrame(frame);
  canvas?.remove();
  canvas = null;
}
function throwIt() {
  stop();
  canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;z-index:14;pointer-events:none';
  document.body.append(canvas);
  const x = canvas.getContext('2d'), w = canvas.width = innerWidth, h = canvas.height = innerHeight;
  const bits = Array.from({ length: 150 }, (_, i) => {
    const left = i % 2, speed = 500 + Math.random() * 700, angle = (left ? -60 : -120) * Math.PI / 180 + (Math.random() - .5) * .8;
    return { x: left ? 0 : w, y: h * .85, dx: Math.cos(angle) * speed, dy: Math.sin(angle) * speed, turn: Math.random() * 7, spin: (Math.random() - .5) * 14, colour: colours[i % colours.length] };
  });
  const began = performance.now();
  let last = began;
  frame = requestAnimationFrame(function draw(now) {
    const t = Math.min(now - last, 50) / 1000;
    last = now;
    x.clearRect(0, 0, w, h);
    for (const b of bits) {
      b.dx *= 1 - t;
      b.dy += 750 * t;
      b.x += b.dx * t;
      b.y += b.dy * t;
      b.turn += b.spin * t;
      x.save();
      x.translate(b.x, b.y);
      x.rotate(b.turn);
      x.scale(1, Math.cos(b.turn * 2));
      x.fillStyle = b.colour;
      x.fillRect(-5, -3, 10, 6);
      x.restore();
    }
    if (now - began > 4500) stop(); else frame = requestAnimationFrame(draw);
  });
}
mc.on('message', m => {
  const text = m.text.toLowerCase();
  if (s.words.toLowerCase().split(',').some(w => w.trim() && text.includes(w.trim()))) throwIt();
});
return stop;
