import { button, el, link } from '../dom.js';

export function initMenu(menus, categories) {
  const controls = document.querySelector('#categories');
  const input = document.querySelector('#menu-search');
  const grid = document.querySelector('#menu-results');
  const count = document.querySelector('#menu-count');
  const note = document.querySelector('#menu-note');
  const pick = document.querySelector('#menu-pick');
  const pickText = pick.querySelector('span');
  let current;
  let category = 'all';
  let lastHour;

  const normalize = (text) => text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
  const prices = new Intl.NumberFormat('ru-RU');

  function updateRecommendation() {
    if (!current || lastHour === undefined) return;
    const category = lastHour < 12 ? 'breakfast' : lastHour < 17 ? 'coffee' : 'dessert';
    const item = current.items.find((entry) => entry.category === category);
    pick.hidden = !item;
    if (item) {
      const labels = { breakfast: 'К завтраку', coffee: 'Кофе днём', dessert: 'К вечеру' };
      pickText.textContent = labels[category] + ' · ' + item.title;
    }
  }

  function renderItems() {
    const terms = normalize(input.value).split(/\s+/).filter(Boolean);
    const visible = current.items.filter((item) => {
      const candidate = normalize([item.title, categories[item.category], item.detail || ''].join(' '));
      return (category === 'all' || item.category === category)
        && terms.every((term) => candidate.includes(term));
    });
    const results = document.createDocumentFragment();
    for (const item of visible) {
      const card = el('article', 'menu-item');
      const detail = item.detail ? ' · ' + item.detail : '';
      card.append(el('p', 'item-category', categories[item.category] + detail));
      const main = el('div', 'item-main');
      main.append(el('h3', '', item.title));
      if (item.price !== undefined) main.append(el('span', 'price', prices.format(item.price) + ' ₽'));
      card.append(main);
      results.append(card);
    }
    if (!visible.length) {
      const empty = el('div', 'empty');
      empty.append(el('p', '', 'По вашему запросу ничего не нашлось.'));
      const reset = button('Сбросить фильтры', 'button button-outline');
      reset.addEventListener('click', () => {
        input.value = '';
        setCategory('all');
        input.focus();
      });
      empty.append(reset);
      results.append(empty);
    }
    grid.replaceChildren(results);
    count.textContent = 'Найдено позиций: ' + visible.length;
  }

  function setCategory(next) {
    category = next;
    for (const control of controls.children) {
      control.setAttribute('aria-pressed', String(control.dataset.category === category));
    }
    renderItems();
  }

  function setBranch(branch) {
    current = menus[branch.id];
    const available = new Set(current.items.map(({ category }) => category));
    const options = [['all', 'Все'], ...Object.entries(categories).filter(([id]) => available.has(id))];
    controls.replaceChildren(...options.map(([id, label]) => {
      const control = button(label);
      control.dataset.category = id;
      control.addEventListener('click', () => setCategory(id));
      return control;
    }));
    note.textContent = current.summary || 'Подборка из опубликованного меню. Наличие и цены уточняйте в кофейне.';
    for (const source of current.sources) note.append(' ', link(source.label, source.href, 'text-link'));
    setCategory(available.has(category) ? category : 'all');
    updateRecommendation();
  }

  input.addEventListener('input', renderItems);
  return {
    setBranch,
    tick(local) {
      if (Math.floor(local.hour) === lastHour) return;
      lastHour = Math.floor(local.hour);
      updateRecommendation();
    },
  };
}
