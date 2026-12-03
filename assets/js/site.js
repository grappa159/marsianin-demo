import { contacts, effects, loyalty, network, schedules, seasonalOffers, themes } from './config.js';
import { categories, menus } from './menu-data.js';
import { el } from './dom.js';
import { initAtmosphere } from './components/atmosphere.js';
import { initBranches } from './components/branches.js';
import { initMenu } from './components/menu.js';
import { initNavigation } from './components/navigation.js';
import { createZonedClock } from './components/time.js';

initNavigation();
const menu = initMenu(menus, categories);
const branches = initBranches(network, schedules, contacts, menu.setBranch);
initAtmosphere(createZonedClock(network.timeZone), themes, effects, (local) => {
  branches.tick(local);
  menu.tick(local);
});

if (seasonalOffers.length) {
  const list = document.querySelector('#season-list');
  for (const offer of seasonalOffers) list.append(el('li', '', offer));
  document.querySelector('#season').hidden = false;
  document.querySelectorAll('[data-season-link]').forEach((link) => { link.hidden = false; });
}

if (loyalty) {
  const link = document.querySelector('#loyalty-link');
  document.querySelector('#loyalty-text').textContent = loyalty.description;
  link.href = loyalty.href;
  link.textContent = loyalty.label;
  document.querySelector('#loyalty').hidden = false;
}
