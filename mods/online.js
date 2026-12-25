/**
 * @name Online alerts
 * @author Midnight Mods
 * @version 1.0
 * @description Tells you when someone comes online.
 */
const s = mc.settings({
  only: { label: 'Only these people (empty means everyone)', value: '' },
  leave: { label: 'Also when they leave', value: false },
});
const wanted = name => !s.only.trim() || s.only.toLowerCase().split(',').some(n => n.trim() === name.toLowerCase());
mc.on('online', name => { if (wanted(name)) mc.toast(`${name} is online`); });
mc.on('offline', name => { if (s.leave && wanted(name)) mc.toast(`${name} went offline`); });
