export type WishCategory = 'wb' | 'ozon' | 'other';

export interface WishItem {
  /** Уникальный идентификатор подарка (используется как gift_id в Supabase) */
  id: string;
  /** Раздел вишлиста */
  category: WishCategory;
  /** Название товара или подарка */
  title: string;
  /** Опциональная заметка: цвет, размер, артикул или пожелание */
  note?: string;
  /** Ссылка на товар (если указана, откроется в новой вкладке) */
  url?: string;
  /** Если true, рядом с названием появится красный восклицательный знак «Очень хочу!» */
  isPriority?: boolean;
}

export interface WishSectionMeta {
  id: WishCategory;
  title: string;
  subtitle: string;
}

export const WISH_SECTIONS: WishSectionMeta[] = [
  {
    id: 'wb',
    title: 'WB',
    subtitle: 'Подарки с Wildberries — удобно забрать в ближайшем пункте выдачи',
  },
  {
    id: 'ozon',
    title: 'OZON',
    subtitle: 'Подборка с Ozon — для уютного дома, зимы и вдохновения',
  },
  {
    id: 'other',
    title: 'Прочие хотелки',
    subtitle: 'Особенные идеи и сертификаты без привязки к маркетплейсу',
  },
];

/**
 * Список подарков.
 * Чтобы добавить новый подарок, просто допишите объект в массив ниже
 * и задайте ему уникальный id (например, 'wb-11', 'ozon-12', 'other-4').
 */
export const WISHES: WishItem[] = [
  // --- WB (Wildberries) ---
  {
    id: 'wb-1',
    category: 'wb',
    title: 'Ваза',
    url: 'https://www.wildberries.ru/catalog/686892643/detail.aspx',
  },
  {
    id: 'wb-2',
    category: 'wb',
    title: 'Перчатки',
    url: 'https://www.wildberries.ru/catalog/737779406/detail.aspx',
  },
  {
    id: 'wb-3',
    category: 'wb',
    title: 'Комбинезон для спорта',
    url: 'https://www.wildberries.ru/catalog/180809637/detail.aspx?targetUrl=SN',
  },
  {
    id: 'wb-4',
    category: 'wb',
    title: 'Тарелки Pasta Sex Wine',
    url: 'https://www.wildberries.ru/catalog/1031648611/detail.aspx?targetUrl=SN',
  },
  {
    id: 'wb-5',
    category: 'wb',
    title: 'Лампа',
    url: 'https://www.wildberries.ru/catalog/575819458/detail.aspx?targetUrl=SN',
  },
  {
    id: 'wb-6',
    category: 'wb',
    title: 'Картина по номерам',
    url: 'https://www.wildberries.ru/catalog/532202486/detail.aspx?size=733074746',
  },
  {
    id: 'wb-7',
    category: 'wb',
    title: 'Лягушка',
    url: 'https://ozon.ru/t/QWjkPvs',
  },
  {
    id: 'wb-8',
    category: 'wb',
    title: 'Кафф',
    url: 'https://www.wildberries.ru/catalog/616370332/detail.aspx',
  },
  {
    id: 'wb-9',
    category: 'wb',
    title: 'Тарелки',
    url: 'https://www.wildberries.ru/catalog/456863006/detail.aspx?targetUrl=SN',
  },
  {
    id: 'wb-10',
    category: 'wb',
    title: 'Пазлы',
    url: 'https://www.wildberries.ru/catalog/143246707/detail.aspx',
  },
  {
    id: 'wb-11',
    category: 'wb',
    title: 'Подушка Fengur Наволочка декоративная',
    url: 'https://www.wildberries.ru/catalog/1241553136/detail.aspx?size=1826158428',
  },

  // --- OZON ---
  {
    id: 'ozon-1',
    category: 'ozon',
    title: 'Набор для творчества',
    url: 'https://www.ozon.ru/product/nabor-dlya-tvorchestva-businy-dlya-rukodeliya-rakushki-dekor-dlya-doma-interera-ne-5334475564/?is_apparel_size_selected=true&sh=XYfVeGFHyg',
  },
  {
    id: 'ozon-2',
    category: 'ozon',
    title: 'Поднос',
    url: 'https://ozon.ru/t/l1r4WyO',
  },
  {
    id: 'ozon-3',
    category: 'ozon',
    title: 'Столовые приборы',
    url: 'https://ozon.ru/t/pHZIUGE',
  },
  {
    id: 'ozon-4',
    category: 'ozon',
    title: 'Ваза',
    url: 'https://ozon.ru/t/pHZIDSS',
  },
  {
    id: 'ozon-5',
    category: 'ozon',
    title: 'Лейка',
    url: 'https://ozon.ru/t/MnzJc4J',
  },
  {
    id: 'ozon-6',
    category: 'ozon',
    title: 'Атмосферный ароматизатор',
    url: 'https://ozon.ru/t/9oRtTbb',
  },
  {
    id: 'ozon-7',
    category: 'ozon',
    title: 'Лягушка',
    url: 'https://ozon.ru/t/p8zWDO0',
  },
  {
    id: 'ozon-8',
    category: 'ozon',
    title: 'Бальзам для губ',
    url: 'https://ozon.ru/t/Rh6KGBU',
  },
  {
    id: 'ozon-9',
    category: 'ozon',
    title: 'Обвес на сумку',
    url: 'https://ozon.ru/t/BSAvt88',
  },
  {
    id: 'ozon-10',
    category: 'ozon',
    title: 'Картхолдер',
    url: 'https://ozon.ru/t/6lKePBz',
  },
  {
    id: 'ozon-11',
    category: 'ozon',
    title: 'Крем для рук',
    url: 'https://ozon.ru/t/bmJNej6',
  },
  {
    id: 'ozon-12',
    category: 'ozon',
    title: 'Обвес на сумку',
    url: 'https://ozon.ru/t/g5H1E3H',
  },
  {
    id: 'ozon-13',
    category: 'ozon',
    title: 'Магниты на холодильник',
    url: 'https://ozon.ru/t/WAI4iJW',
  },

  // --- Прочие хотелки ---
  {
    id: 'other-1',
    category: 'other',
    title: 'Духи из Magnifique parfums аромат Musk',
    url: 'https://instagram.com/magnifique_parfums/',
  },
  {
    id: 'other-3',
    category: 'other',
    title: 'Сертификат в Kuchenland',
    url: 'https://www.kuchenland.ru/podarochnye-karty/',
  },
];
