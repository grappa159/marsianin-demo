import { button, el, icon, link, readPreference, savePreference } from '../dom.js';

function minutes(time) {
  const [hours, mins] = time.split(':').map(Number);
  return hours * 60 + mins;
}

function routeTo(position) {
  const query = new URLSearchParams({ mode: 'routes', rtext: '~' + position });
  return 'https://yandex.ru/maps/?' + query;
}

export function initBranches(network, schedules, contacts, onChange) {
  const { city, branches } = network;
  const grid = document.querySelector('#location-grid');
  const footer = document.querySelector('#footer-branches');
  const poster = document.querySelector('[data-poster-branches]');
  const feedback = document.querySelector('#copy-feedback');
  const selectors = Array.from(document.querySelectorAll('[data-branch-select]'));
  const saved = readPreference('branch');
  let selected = branches.find(({ id }) => id === saved) || branches[0];

  for (const select of selectors) {
    select.replaceChildren(...branches.map(({ id, code, address }) => {
      const label = select.id ? code + ' · ' + address : code;
      return new Option(label, id);
    }));
    select.addEventListener('change', () => selectBranch(select.value));
  }

  const cards = branches.map((branch) => {
    const { id, code, address } = branch;
    const schedule = schedules[id];
    const fullAddress = city + ', ' + address;
    const contact = contacts[id] || contacts.telegram;
    const range = `Ежедневно ${schedule.open}–${schedule.close}`;
    const route = routeTo(branch.position);
    const card = el('article', 'location-card');
    const cardTop = el('div', 'card-top');
    const status = el('span', 'status');
    cardTop.append(el('span', 'branch-code', code), status);
    const phone = el('div', 'card-contact');
    phone.append(link(contact.label, contact.href));
    const actions = el('div', 'card-actions');
    const choose = button('Выбрать', 'button button-outline');
    choose.addEventListener('click', () => selectBranch(id));
    const routeLink = link('Маршрут', route, 'button button-outline');
    routeLink.setAttribute('aria-label', 'Маршрут · ' + address);
    const copy = button('', 'icon-button');
    copy.setAttribute('aria-label', 'Копировать адрес · ' + address);
    copy.append(icon('copy'));
    copy.addEventListener('click', async () => {
      // Clipboard and selectable fallback follow the shared demo core.
      try {
        await navigator.clipboard.writeText(fullAddress);
        feedback.textContent = 'Адрес скопирован · ' + address;
      } catch {
        feedback.textContent = fullAddress;
        const range = document.createRange();
        range.selectNodeContents(feedback);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
    actions.append(choose, routeLink, copy);
    card.append(cardTop, el('h3', '', address), el('p', 'schedule', range), phone, actions);
    grid.append(card);

    const footerBranch = el('div');
    footerBranch.append(el('p', '', code + ' · ' + address + ' · ' + schedule.open + '–' + schedule.close));
    footerBranch.append(link(contact.label, contact.href), link('Маршрут', route));
    footer.append(footerBranch);
    const posterCode = el('span', '', code);
    poster.append(posterCode);
    return { branch, card, status, choose, posterCode, schedule };
  });

  function selectBranch(id, persist = true) {
    selected = branches.find((branch) => branch.id === id) || selected;
    if (persist) savePreference('branch', selected.id);
    for (const selector of selectors) selector.value = selected.id;
    for (const { branch, card, choose, posterCode } of cards) {
      const active = branch.id === selected.id;
      card.classList.toggle('selected', active);
      choose.setAttribute('aria-pressed', String(active));
      choose.setAttribute('aria-label', `${active ? 'Выбрана кофейня' : 'Выбрать кофейню'} ${branch.code}`);
      choose.textContent = active ? 'Выбрана' : 'Выбрать';
      posterCode.classList.toggle('current', active);
    }
    onChange(selected);
  }

  function tick(local) {
    const current = minutes(local.time);
    for (const { status, schedule } of cards) {
      const inside = current >= minutes(schedule.open) && current < minutes(schedule.close);
      status.dataset.open = String(inside);
      status.textContent = inside ? 'Открыто' : 'Закрыто';
      status.title = inside ? 'До ' + schedule.close : 'Открытие в ' + schedule.open;
    }
  }

  selectBranch(selected.id, false);
  return { tick };
}
