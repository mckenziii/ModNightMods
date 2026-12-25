/**
 * @name Shooting stars
 * @author Midnight Mods
 * @version 1.0
 * @description Now and then, a shooting star crosses the window.
 */
const s = mc.settings({ often: { label: 'How often', value: 5, min: 1, max: 10 } });
let timer;
function next() {
  timer = setTimeout(() => {
    if (!document.hidden) {
      const star = document.createElement('div');
      star.setAttribute('aria-hidden', 'true');
      star.style.cssText = `position:fixed;z-index:9;pointer-events:none;left:${20 + Math.random() * 75}%;top:${Math.random() * 35}%;width:130px;height:2px;border-radius:2px;background:linear-gradient(90deg,#fff,transparent)`;
      document.body.append(star);
      star.animate([
        { transform: 'rotate(-28deg) translateX(0)', opacity: 0 },
        { opacity: 1, offset: .25 },
        { transform: 'rotate(-28deg) translateX(-520px)', opacity: 0 },
      ], { duration: 1100, easing: 'ease-in' }).onfinish = () => star.remove();
    }
    next();
  }, (12 - s.often) * (1000 + Math.random() * 2500));
}
next();
return () => clearTimeout(timer);
