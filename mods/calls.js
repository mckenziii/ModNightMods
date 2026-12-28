/**
 * @name Self-hosted calls
 * @author ModNightMods
 * @version 1.1
 * @description Voice calls that you or a friend host. ⚠️ Read first: hosting installs Cloudflare's tunnel program (56 MB) and turns on a tunnel, which puts the call page on the internet. Joining a call doesn't. You can turn noise suppression on or off in the call window.
 */
// The app may only connect to its own server, and that stays so. Calls open in ModNight Voice, a small program that ModNightMods
// installs along with this mod. Nobody joins by just clicking an invite: that program first asks for a name and shows who hosts it
const s = mc.settings({
  server: { label: 'Your call server, if you have one that is always on (like voice.example.com)', value: '' },
  warn: { label: 'Warn me before hosting', value: true },
});
function start(what) {
  const link = document.createElement('a');
  link.href = 'modnightvoice:' + what;
  link.click();
  // Windows doesn't say whether it knew what to open
  setTimeout(() => { if (document.hasFocus()) mc.toast('No call window? Open ModNightMods, turn on Self-hosted calls and click Apply changes'); }, 6000);
}
// Starts like a rule for the beginning of a message, which matches nothing here, so it is tried before the one for ordinary links
mc.format(/^(?!)|(?<![\w/])https:\/\/[a-z0-9.-]+(?::\d{2,5})?\/#[a-hjkmnp-z2-9]{4}-[a-hjkmnp-z2-9]{4}-[a-hjkmnp-z2-9]{4}(?![\w-])/, link => {
  const { host, hash } = new URL(link);
  return { text: `📞 Join call · ${host}`, className: 'mc-call', title: 'Opens ModNight Voice', onClick: () => start(`join/${host}/${hash.slice(1)}`) };
});
mc.css(`
  .mc-call { display: inline-block; max-width: 100%; padding: 6px 12px; border-radius: 9px; background: var(--accent); color: #fff; font-weight: 600; overflow-wrap: anywhere; cursor: pointer; text-shadow: 0 1px 2px #0007; }
  .mc-call:hover { filter: brightness(1.12); }
`);
if (mc.popout) return;
// Hosting from this PC installs something and puts a page online, so say so first. A call server of your own needs neither
mc.css(`
  .mc-tunnel { width: min(460px, 94vw); padding: 24px 24px 84px; border: 1px solid #7a4fd0; border-radius: 16px; color: #f2f0fa; background: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22420%22%20height%3D%2264%22%20fill%3D%22%2307050d%22%3E%3Cg%20transform%3D%22translate(16%2010)scale(0.450)%22%3E%3Cpath%20d%3D%22M22%20121C18%2080%2034%2058%2050%2058s32%2022%2028%2063zM27%2038%2029%208l18%2016zM73%2038%2071%208%2053%2024z%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2242%22%20rx%3D%2224%22%20ry%3D%2220%22%2F%3E%3Cpath%20d%3D%22M74%20114c30%202%2034-30%2020-40%22%20fill%3D%22none%22%20stroke%3D%22%2307050d%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22%23ffd86b%22%3E%3Cellipse%20cx%3D%2241%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3Cellipse%20cx%3D%2259%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(150%2024)scale(0.333)%22%3E%3Cpath%20d%3D%22M22%20121C18%2080%2034%2058%2050%2058s32%2022%2028%2063zM27%2038%2029%208l18%2016zM73%2038%2071%208%2053%2024z%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2242%22%20rx%3D%2224%22%20ry%3D%2220%22%2F%3E%3Cpath%20d%3D%22M74%20114c30%202%2034-30%2020-40%22%20fill%3D%22none%22%20stroke%3D%22%2307050d%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22%23c9b4ff%22%3E%3Cellipse%20cx%3D%2241%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3Cellipse%20cx%3D%2259%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(236%202)scale(0.517)%22%3E%3Cpath%20d%3D%22M22%20121C18%2080%2034%2058%2050%2058s32%2022%2028%2063zM27%2038%2029%208l18%2016zM73%2038%2071%208%2053%2024z%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2242%22%20rx%3D%2224%22%20ry%3D%2220%22%2F%3E%3Cpath%20d%3D%22M74%20114c30%202%2034-30%2020-40%22%20fill%3D%22none%22%20stroke%3D%22%2307050d%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22%23c9b4ff%22%3E%3Cellipse%20cx%3D%2241%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3Cellipse%20cx%3D%2259%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(352%2018)scale(0.383)%22%3E%3Cpath%20d%3D%22M22%20121C18%2080%2034%2058%2050%2058s32%2022%2028%2063zM27%2038%2029%208l18%2016zM73%2038%2071%208%2053%2024z%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2242%22%20rx%3D%2224%22%20ry%3D%2220%22%2F%3E%3Cpath%20d%3D%22M74%20114c30%202%2034-30%2020-40%22%20fill%3D%22none%22%20stroke%3D%22%2307050d%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22%23ffd86b%22%3E%3Cellipse%20cx%3D%2241%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3Cellipse%20cx%3D%2259%22%20cy%3D%2242%22%20rx%3D%224%22%20ry%3D%225%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E') 50% 100% no-repeat, linear-gradient(#07050d, #120b24 55%, #3d2180); }
  .mc-tunnel::backdrop { background: #000a; }
  .mc-tunnel .sign { display: block; width: fit-content; margin: 0 auto 6px; font-size: 56px; line-height: 1.1; text-align: center; filter: drop-shadow(0 0 14px #ffd86b88); animation: mc-tunnel-look .5s ease-out 2; }
  @keyframes mc-tunnel-look { 50% { transform: scale(1.14) rotate(-4deg); } }
  @media (prefers-reduced-motion: reduce) { .mc-tunnel .sign { animation: none; } }
  .mc-tunnel h2 { margin: 0 0 12px; font-size: 20px; text-align: center; color: #ffd86b; }
  .mc-tunnel p { margin: 0 0 10px; color: #d9d2ee; }
  .mc-tunnel ul { margin: 0 0 14px; padding-left: 20px; display: grid; gap: 7px; }
  .mc-tunnel label { display: flex; align-items: center; gap: 8px; margin: 0 0 16px; }
  .mc-tunnel label input { width: auto; margin: 0; }
  .mc-tunnel div { display: flex; flex-wrap: wrap; gap: 8px; }
  .mc-tunnel button { padding: 10px 16px; border: 1px solid #7a4fd0; border-radius: 9px; background: #261c44; color: #fff; font-weight: 600; }
  .mc-tunnel button.go { background: #7a4fd0; }
`);
let warning;
function host() {
  if (!s.warn) return start('host');
  if (warning) return;
  const make = (tag, text, more) => Object.assign(document.createElement(tag), { textContent: text }, more);
  warning = make('dialog', '', { className: 'mc-tunnel' });
  warning.setAttribute('aria-labelledby', 'mc-tunnel-title');
  const points = make('ul', ''), skip = make('input', '', { type: 'checkbox' }), again = make('label', ''), row = make('div', '');
  points.append(
    make('li', "It installs Cloudflare's tunnel program, cloudflared (56 MB), if you don't have it yet."),
    make('li', 'It turns on a Cloudflare tunnel from your PC. Your call page is then on the internet, and anyone with the invite can join.'),
    make('li', "It uses Cloudflare's free tunnel, so their terms apply."));
  again.append(skip, "Don't warn me again");
  row.append(make('button', 'Continue', { type: 'button', className: 'go', onclick: () => { if (skip.checked) s.warn = false; warning.close(); start('host'); } }), make('button', 'Cancel', { type: 'button', onclick: () => warning.close() }));
  const sign = make('span', '⚠️', { className: 'sign' });
  sign.setAttribute('aria-hidden', 'true');
  warning.append(sign, make('h2', 'Read this first: hosting turns on a Cloudflare tunnel', { id: 'mc-tunnel-title' }), make('p', 'If you go on and click Start hosting in the next window:'), points,
    make('p', 'Nothing else on your PC is shared. The tunnel turns off when you close the hosting window.'), again, row);
  warning.onclose = () => { warning.remove(); warning = null; };
  document.querySelector('main')?.append(warning);
  warning.showModal();
}
mc.button('Host call', () => {
  const server = s.server.trim().replace(/^https:\/\//i, '').replace(/[/#].*$/, '').toLowerCase();
  if (!server) return host();
  if (!/^[a-z0-9.-]+(:\d{2,5})?$/.test(server)) return mc.toast("The call server's address in Settings doesn't work");
  const letters = 'abcdefghjkmnpqrstuvwxyz23456789', code = Array.from(crypto.getRandomValues(new Uint8Array(12)), (n, i) => (i && i % 4 === 0 ? '-' : '') + letters[n % letters.length]).join('');
  mc.type(`https://${server}/#${code}`);
  mc.toast('The invite is in the text box. Press Enter to send it');
  start(`join/${server}/${code}`);
});
return () => warning?.close();
