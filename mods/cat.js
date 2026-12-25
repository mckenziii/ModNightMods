/**
 * @name Desktop cat
 * @author Midnight Mods
 * @version 1.0
 * @description A little pixel cat that chases your mouse, sits down when it gets there, and naps when you stop.
 */
// Inspired by the classic "neko" programs, with its own drawings. # is the outline, w the fur, p the inside of an ear
const coats = { White: ['#fff', '#15131f', '#f3a6b8'], Ginger: ['#f2a14e', '#3a1d0c', '#ffd9b0'], Black: ['#2c2a38', '#c9c3e6', '#8a7fb5'], Grey: ['#a9adbd', '#1c1d28', '#f3c1cb'] };
const s = mc.settings({ coat: { label: 'Colour', value: 'White', options: Object.keys(coats) }, size: { label: 'Size', value: 2, min: 1, max: 4 } }, draw);

const head = ['', '..#........#', '.#p#......#p#', '.#pw######wp#', '.#wwwwwwwwww#', '.#ww#wwww#ww#', '.#ww#wwww#ww#', '.#wwwwppwwww#', '..#wwwwwwww#', '...########'];
const back = ['', '..#........#', '.#w#......#w#', '.#ww######ww#', '.#wwwwwwwwww#', '.#wwwwwwwwww#', '.#wwwwwwwwww#', '.#wwwwwwwwww#', '..#wwwwwwww#', '...########'];
const frames = {
  sit: [[...head, '...#wwwwww#..##', '..#wwwwwwww##ww#', '..#w#wwww#w#.#w#', '..#w#wwww#w##ww#', '..#ww#ww#ww#w##', '...##########']],
  sleep: [
    ['', '', '', '', '', '', '..#....#', '.#p#..#p#', '.#pw##wp#####', '.#wwwwwwwwwww#', '.#w##ww##wwwww#', '.#wwwwwwwwwwww#', '.#wwwppwwww###w#', '..#wwwwwww#www#', '...###########'],
    ['', '', '', '', '', '', '', '..#....#', '.#p#..#p#####', '.#pw##wpwwwww#', '.#w##ww##wwwww#', '.#wwwwwwwwwwww#', '.#wwwppwwww###w#', '..#wwwwwww#www#', '...###########'],
  ],
  side: [
    ['', '', '..........#..#', '#........#p##p#', '##.......#wwww#', '.##......#w#w#w#', '..########wwwwp#', '..#wwwwwwwwwww#', '..#wwwwwwwwww#', '..#wwwwwwwwww#', '.#www######www#', '#ww#.......#ww#', '###.........###'],
    ['', '..........#..#', '.........#p##p#', '.........#wwww#', '.##......#w#w#w#', '###.######wwwwp#', '..##wwwwwwwwww#', '..#wwwwwwwwww#', '..#wwwwwwwwww#', '..#wwwwwwwwww#', '...#ww####ww#', '...#ww##.#ww#', '....###...##'],
  ],
  down: [
    [...head, '...#wwwwww#', '...#wwwwww#', '...#ww##ww#', '...#ww#.##', '....##'],
    [...head, '...#wwwwww#', '...#wwwwww#', '...#ww##ww#', '....##.#ww#', '........##'],
  ],
  up: [
    [...back, '...#ww##ww#', '...#ww##ww#', '...#ww##ww#', '...#ww#.##', '....##'],
    [...back, '...#ww##ww#', '...#ww##ww#', '...#ww##ww#', '....##.#ww#', '........##'],
  ],
};
const cat = document.createElement('canvas'), x = cat.getContext('2d');
cat.width = cat.height = 16;
cat.id = 'mc-cat';
cat.setAttribute('aria-hidden', 'true');
cat.style.cssText = 'position:fixed;left:0;top:0;z-index:15;pointer-events:none;image-rendering:pixelated';
document.body.append(cat);

let at = { x: 60, y: innerHeight - 60 }, mouse = { ...at }, pose = 'sit', step = 0, still = 0, flipped = false;
function draw() {
  const [fur, line, ear] = coats[s.coat] || coats.White, list = frames[pose], size = 16 * s.size;
  x.clearRect(0, 0, 16, 16);
  list[(pose === 'sleep' ? step >> 3 : step) % list.length].forEach((row, y) => [...row].forEach((c, i) => {
    if (c === '.') return;
    x.fillStyle = c === '#' ? line : c === 'p' ? ear : fur;
    x.fillRect(i, y, 1, 1);
  }));
  cat.style.width = cat.style.height = size + 'px';
  cat.style.transform = `translate(${Math.round(at.x - size / 2)}px, ${Math.round(at.y - size / 2)}px) scaleX(${flipped ? -1 : 1})`;
}
const move = e => { mouse = { x: e.clientX, y: e.clientY }; };
addEventListener('pointermove', move);
const timer = setInterval(() => {
  step++;
  const dx = mouse.x - at.x, dy = mouse.y - at.y, far = Math.hypot(dx, dy), near = 16 + 14 * s.size;
  if (far > near) {
    const go = Math.min(13, far - near + 1);
    at = { x: at.x + dx / far * go, y: at.y + dy / far * go };
    still = 0;
    pose = Math.abs(dx) > Math.abs(dy) * .8 ? 'side' : dy > 0 ? 'down' : 'up';
    flipped = pose === 'side' && dx < 0;
  } else {
    pose = ++still > 60 ? 'sleep' : 'sit';
    flipped = false;
  }
  draw();
}, 100);
draw();
return () => { clearInterval(timer); removeEventListener('pointermove', move); cat.remove(); };
