/* =========================================================
   LAYL — настройки магазина. Меняйте только этот файл.
   ========================================================= */
window.LAYL_CONFIG = {
  brand: 'LAYL',

  // Куда приходят заказы
  whatsappNumber: '393520535073',                           // номер для заказов (без «+»)
  whatsappLink: 'https://wa.me/message/UUZS4644TCP7C1',     // ссылка из QR-кода бизнес-аккаунта
  telegramUsername: 'sjaiwx',

  // Будущий Telegram-бот / CRM: если указать URL, заказ дополнительно
  // отправится туда POST-запросом в формате JSON (см. README.md)
  orderWebhookUrl: '',

  // Валюты. Все цены товаров указаны в тенге (KZT) и пересчитываются по курсу.
  // rate = сколько тенге стоит 1 единица валюты. Курс Нацбанка РК на 11.11.2026.
  baseCurrency: 'KZT',
  defaultCurrency: 'KZT',
  currencies: {
    KZT: { symbol: '₸', rate: 1,      roundTo: 1,  label: 'KZT ₸' },
    USD: { symbol: '$', rate: 447.52, roundTo: 1,  label: 'USD $' },
    EUR: { symbol: '€', rate: 502.21, roundTo: 1,  label: 'EUR €' },
    RUB: { symbol: '₽', rate: 5.41,   roundTo: 10, label: 'RUB ₽' },
  },

  announcement: 'Заказ в WhatsApp или Telegram — ответим в течение часа',

  categories: [
    { id: 'all', label: 'Все' },
    { id: 'hoodies', label: 'Худи' },
    { id: 'tees', label: 'Футболки' },
  ],

  // Пасхалка: слово «forgive» в описании худи ведёт на страницу /forgive/,
  // она открывает скидку. Чтобы выключить: secretDeal: null
  secretDeal: { product: 'forgive-hoodie', percent: 20, code: 'FORGIVE20' },

  // Товары. price — в тенге.
  products: [
    {
      id: 'forgive-hoodie',
      name: 'Forgive Hoodie',
      subtitle: 'Чёрный · «forgive.» на спине',
      category: 'hoodies',
      price: 13990,
      badge: 'Первый дроп',
      image: 'img/forgive-hoodie.webp',
      images: ['img/forgive-hoodie.webp', 'img/hoodie-front.webp'],
      sizes: ['S', 'M', 'L'],
      description: '«forgive.» — прощай. Плотный хлопковый худи свободного кроя с жёлтой рукописной надписью на спине и подписью LAYL.',
    },
    {
      id: 'more-than-i-was-hoodie',
      name: 'More Than I Was Hoodie',
      subtitle: 'Чёрный · синий блок с фразой на спине',
      category: 'hoodies',
      price: 13990,
      badge: 'Первый дроп',
      image: 'img/more-than-i-was-hoodie.webp',
      available: false,
      images: ['img/more-than-i-was-hoodie.webp', 'img/hoodie-front.webp'],
      sizes: ['S', 'M', 'L'],
      description: '«I’m not everything I want to be, but I’m more than I was» — «я ещё не всё, кем хочу быть, но я больше, чем был». Худи оверсайз с ярким синим принтом на спине.',
    },
    {
      id: 'signature-tee-black',
      name: 'Signature Tee',
      subtitle: 'Чёрная · логотип на груди',
      category: 'tees',
      price: 9990,
      badge: 'Первый дроп',
      image: 'img/tee-letter-back.webp',
      images: ['img/tee-letter-back.webp', 'img/signature-tee-black.webp'],
      sizes: ['S', 'M', 'L'],
      description: 'Плотная чёрная футболка свободного кроя с белым логотипом LAYL на груди.',
    },
  ],

  deliveryOptions: ['Курьер', 'Почта', 'Самовывоз'],
};
