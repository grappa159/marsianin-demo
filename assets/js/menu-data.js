export const categories = {
  breakfast: 'Завтраки',
  coffee: 'Кофе',
  signature: 'Авторские напитки',
  tea: 'Чай',
  dessert: 'Десерты',
  kitchen: 'Основные блюда',
};

function item(category, title, price, detail) {
  return { category, title, price, detail };
}

const espresso = item('coffee', 'Эспрессо', 190);
const cappuccino = item('coffee', 'Капучино', 230, '200 мл');
const filter = item('coffee', 'Фильтр', 220, '200 мл');
const syrniki = item('breakfast', 'Сырники с ягодой и греческим йогуртом', 450);
const basilRaf = item('signature', 'Раф с базиликом', 360);
const citrusMatcha = item('signature', 'Маття с цитрусом', 380);
const chineseTea = item('tea', 'Китайский чай', 390);
const napoleon = item('dessert', 'Наполеон', 280);
const chickenBroth = item('kitchen', 'Куриный бульон', 320);

export const menus = {
  p7: {
    sources: [
      { label: 'Меню, опубликованное заведением', href: 'https://restaurantguru.ru/Marsianin-Kaliningrad/menu' },
      { label: 'Меню на Restoclub', href: 'https://www.restoclub.ru/klng/place/marsianin/menu' },
    ],
    items: [
      syrniki, cappuccino, napoleon,
      item('breakfast', 'Яйца по-итальянски', 370),
      item('breakfast', 'Большой завтрак с форелью и креветками', 1150),
      espresso, filter, basilRaf, citrusMatcha, chineseTea,
      item('tea', 'Чай с саган-дайля и лимонником', 370),
      item('dessert', 'Пирог с малиной', 330),
      item('dessert', 'Булка с корицей', 190),
      chickenBroth,
    ],
  },
  o12: {
    sources: [{ label: 'Меню, опубликованное заведением', href: 'https://restaurantguru.ru/Marsianin-Kaliningrad-2/menu' }],
    items: [
      item('breakfast', 'Драники с форелью и соусом из копчёного сулугуни', 670), filter, napoleon,
      syrniki, item('breakfast', 'Овсяная каша с солёной карамелью, шоколадным крамблом и фундуком', 320),
      cappuccino, espresso, basilRaf, citrusMatcha, chineseTea,
      item('tea', 'Чай с барбарисом и лемонграссом', 380),
      item('dessert', 'Маритоццо с шоколадом', 210),
      item('kitchen', 'Паста с цыплёнком, вялеными томатами и песто', 550),
      item('kitchen', 'Паста с грибами, шпинатом и трюфельным соусом', 520),
      chickenBroth,
    ],
  },
  s8: {
    summary: 'В открытом обзоре кофейни опубликованы группы блюд. Цены и составы можно уточнить в кофейне.',
    sources: [{ label: 'Обзор кофейни и меню от 30 ноября', href: 'https://woman.rambler.ru/home/57510597-gastronovosti-taverna-v-zamke-bliny-iz-nulevyh-i-novye-kofeyni/' }],
    items: [
      item('breakfast', 'Блины с начинками'),
      item('coffee', 'Спешелти-кофе'),
      item('dessert', 'Выпечка и десерты с витрины'),
      item('kitchen', 'Боулы'),
    ],
  },
};
