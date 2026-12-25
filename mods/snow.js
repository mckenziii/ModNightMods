/**
 * @name Falling snow
 * @author Midnight Mods
 * @version 1.0
 * @description Gentle snow over the whole app.
 */
const s = mc.settings({ amount: { label: 'Amount', value: 60, min: 10, max: 200 } });
const canvas = document.createElement('canvas');
canvas.setAttribute('aria-hidden', 'true');
canvas.style.cssText = 'position:fixed;inset:0;z-index:9;pointer-events:none;opacity:.7';
document.body.append(canvas);
const x = canvas.getContext('2d'), flakes = [];
const flake = y => ({ x: Math.random(), y, size: .8 + Math.random() * 2, speed: 18 + Math.random() * 34, sway: Math.random() * 7 });
let frame, last = performance.now();
function draw(now) {
  const w = canvas.width = innerWidth, h = canvas.height = innerHeight, passed = Math.min(now - last, 100) / 1000;
  last = now;
  while (flakes.length < s.amount) flakes.push(flake(Math.random() * h));
  flakes.length = s.amount;
  x.fillStyle = '#fff';
  flakes.forEach((f, i) => {
    f.y += f.speed * passed;
    if (f.y > h + 5) flakes[i] = f = flake(-5);
    x.beginPath();
    x.arc(f.x * w + Math.sin(now / 1400 + f.sway) * 12, f.y, f.size, 0, 7);
    x.fill();
  });
  frame = requestAnimationFrame(draw);
}
frame = requestAnimationFrame(draw);
return () => { cancelAnimationFrame(frame); canvas.remove(); };
