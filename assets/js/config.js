export const network = {
  city: 'Калининград',
  timeZone: 'Europe/Kaliningrad',
  branches: [
    { id: 'p7', code: 'П7', address: 'Пролетарская, 7', position: '54.712222,20.512539' },
    { id: 'o12', code: 'О12', address: 'Октябрьская, 12', position: '54.700835,20.516102' },
    { id: 's8', code: 'С8', address: 'Советский проспект, 8', position: '54.722592,20.499977' },
  ],
};

export const schedules = {
  p7: { open: '08:00', close: '20:00' },
  o12: { open: '08:00', close: '21:00' },
  s8: { open: '07:45', close: '21:00' },
};

export const contacts = {
  p7: { label: '+7 (995) 303-69-64', href: 'tel:+79953036964' },
  o12: { label: '+7 (993) 731-36-96', href: 'tel:+79937313696' },
  telegram: { label: 'Telegram кофеен', href: 'https://t.me/marsianin_coffee' },
};

export const themes = {
  defaultMode: 'auto',
  modes: ['day', 'night', 'auto'],
  phases: [
    { id: 'day', start: 7, end: 17 },
    { id: 'evening', start: 17, end: 22 },
    { id: 'night', start: 22, end: 7 },
  ],
};

export const effects = { orbitSeconds: 60, steamSeconds: 4 };
export const seasonalOffers = [];
export const loyalty = {
  description: 'Сеть запустила бонусную программу в октябре 2026 года. Актуальные условия и способ подключения уточняйте у команды кофеен.',
  label: 'Канал кофеен',
  href: contacts.telegram.href,
};
