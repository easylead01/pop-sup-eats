import menuCatalog from '@/data/menu.catalog.json';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  pieces?: string;
  size?: string;
  calories?: number;
  category: string;
  /** Явная подкатегория роллов; если не задана — определяется по словам в названии/составе */
  subcategory?: 'classic' | 'baked' | 'tempura';
  image: string;
  productUrl?: string;
  ingredients: string[];
  allergens: string[];
  isNew?: boolean;
  isHit?: boolean;
  oldPrice?: number;
  economy?: number;
  /** Для сетов: из каких роллов состоит */
  setItems?: SetComponent[];
  /** Большое фото для окна товара: у роллов это вся порция */
  detailImage?: string;
}

export interface SetComponent {
  name: string;
  pieces?: string;
  image?: string;
  /** id товара в меню, если такой ролл можно открыть отдельно */
  productId?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export const categories: Category[] = [
  { id: 'rolls', name: 'Роллы', icon: '🍣', image: 'cat-rolls' },
  { id: 'rolls-baked', name: 'Роллы запеченные', icon: '🔥', image: 'cat-rolls-baked' },
  { id: 'rolls-tempura', name: 'Роллы горячие', icon: '🍤', image: 'cat-rolls-tempura' },
  { id: 'sets', name: 'Сеты', icon: '🍱', image: 'cat-sets' },
  { id: 'sushi', name: 'Суши', icon: '🥢', image: 'cat-sushi' },
  { id: 'pizza', name: 'Пицца', icon: '🍕', image: 'cat-pizza' },
  { id: 'salads', name: 'Салаты', icon: '🥗', image: 'cat-salads' },
  { id: 'wok', name: 'Лапша / WOK', icon: '🍜', image: 'cat-wok' },
  { id: 'snacks', name: 'Закуски', icon: '🥟', image: 'cat-snacks' },
  { id: 'sauces', name: 'Соусы', icon: '🫙', image: 'cat-sauces' },
];

// Меню Окианавы: роллы, сеты, суши, пицца, лапша, закуски, салаты
const menuProducts = menuCatalog as Product[];

const saucesProducts: Product[] = [
  {
    "id": "22",
    "name": "Соевый соус",
    "description": "Классический соус для суши",
    "price": 50,
    "weight": "50 мл",
    "category": "sauces",
    "image": "sauce-soy",
    "ingredients": [
      "соевые бобы",
      "пшеница",
      "соль"
    ],
    "allergens": [
      "соя",
      "глютен"
    ]
  },
  {
    "id": "23",
    "name": "Спайси майонез",
    "description": "Острый майонез для роллов",
    "price": 70,
    "weight": "50 мл",
    "category": "sauces",
    "image": "sauce-spicy-mayo",
    "ingredients": [
      "майонез",
      "соус чили",
      "специи"
    ],
    "allergens": [
      "яйца"
    ]
  },
  {
    "id": "33",
    "name": "Соус Унаги",
    "description": "Сладкий соус для угря и роллов",
    "price": 60,
    "weight": "50 мл",
    "category": "sauces",
    "image": "sauce-unagi",
    "ingredients": [
      "соевый соус",
      "мирин",
      "сахар"
    ],
    "allergens": [
      "соя"
    ]
  },
  {
    "id": "52",
    "name": "Соус Терияки",
    "description": "Сладко-солёный соус для мяса",
    "price": 70,
    "weight": "50 мл",
    "category": "sauces",
    "image": "sauce-teriyaki",
    "ingredients": [
      "соевый соус",
      "сахар",
      "мирин",
      "саке"
    ],
    "allergens": [
      "соя"
    ],
    "isHit": true
  },
  {
    "id": "53",
    "name": "Васаби",
    "description": "Острая японская горчица",
    "price": 40,
    "weight": "30 г",
    "category": "sauces",
    "image": "sauce-wasabi",
    "ingredients": [
      "хрен",
      "горчица",
      "краситель"
    ],
    "allergens": []
  },
  {
    "id": "54",
    "name": "Имбирь маринованный",
    "description": "Розовый имбирь гари для суши",
    "price": 40,
    "weight": "50 г",
    "category": "sauces",
    "image": "sauce-ginger",
    "ingredients": [
      "имбирь",
      "уксус",
      "сахар",
      "соль"
    ],
    "allergens": []
  }
];

export const products: Product[] = [...menuProducts, ...saucesProducts];

const ROLL_SECTIONS: Record<string, Product['subcategory']> = {
  rolls: 'classic',
  'rolls-baked': 'baked',
  'rolls-tempura': 'tempura',
};

export const getProductsByCategory = (categoryId: string) => {
  const section = ROLL_SECTIONS[categoryId];
  if (section) return products.filter((p) => p.category === 'rolls' && p.subcategory === section);
  return products.filter((p) => p.category === categoryId);
};

export const getProduct = (id: string) => products.find((p) => p.id === id);
