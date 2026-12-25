/**
 * @name Message sounds
 * @author Midnight Mods
 * @version 1.0
 * @description Plays a soft sound when someone messages you.
 */
const s = mc.settings({
  sound: { label: 'Sound', value: 'Chime', options: ['Chime', 'Pop', 'Bell'] },
  volume: { label: 'Volume', value: 40 },
  global: { label: 'Also for global chat', value: true },
}, play);
let audio;
function note(pitch, at, length, shape) {
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
  o.type = shape;
  o.frequency.value = pitch;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(s.volume / 250, t + .01);
  g.gain.exponentialRampToValueAtTime(.0001, t + length);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + length);
}
function play() {
  if (!s.volume) return;
  audio ??= new AudioContext();
  audio.resume();
  if (s.sound === 'Chime') { note(659, 0, .5, 'sine'); note(988, .11, .7, 'sine'); }
  if (s.sound === 'Pop') note(420, 0, .12, 'triangle');
  if (s.sound === 'Bell') { note(880, 0, 1.2, 'sine'); note(2217, 0, .6, 'sine'); }
}
mc.on('message', m => { if (!m.mine && (m.chat === 'private' || s.global)) play(); });
return () => audio?.close();
