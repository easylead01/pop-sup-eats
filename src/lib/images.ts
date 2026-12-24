import { Product } from '@/data/products';
import rollsCategoryImage from '@/assets/Роллы.jpg';
import rollsBakedCategoryImage from '@/assets/Запеченные роллы.jpg';
import tempuraRollsCategoryImage from '@/assets/Темпура Роллы.jpg';
import setsCategoryImage from '@/assets/Сеты.jpg';
import sushiCategoryImage from '@/assets/Суши.jpg';
import pizzaCategoryImage from '@/assets/Пицца.jpg';
import saladsCategoryImage from '@/assets/Салаты.jpg';
import wokCategoryImage from '@/assets/Лапша WOK.jpg';
import snacksCategoryImage from '@/assets/Закуски.jpg';
import saucesCategoryImage from '@/assets/Соусы.jpg';

const defaultProductImage = rollsCategoryImage;

export const productImages: Record<string, string> = {
  'sushi-salmon': sushiCategoryImage,
  'sushi-tuna': sushiCategoryImage,
};

export const categoryImages: Record<string, string> = {
  'cat-rolls': rollsCategoryImage,
  'cat-rolls-baked': rollsBakedCategoryImage,
  'cat-rolls-tempura': tempuraRollsCategoryImage,
  'cat-sets': setsCategoryImage,
  'cat-sushi': sushiCategoryImage,
  'cat-pizza': pizzaCategoryImage,
  'cat-salads': saladsCategoryImage,
  'cat-wok': wokCategoryImage,
  'cat-snacks': snacksCategoryImage,
  'cat-sauces': saucesCategoryImage,
};

export const getProductImage = (imageKey: string): string => {
  if (!imageKey) return defaultProductImage;
  if (imageKey.startsWith('http')) {
    return imageKey;
  }
  if (imageKey.startsWith('/')) {
    const base = import.meta.env.BASE_URL || '/';
    const url = `${base.replace(/\/$/, '')}/${imageKey.replace(/^\//, '')}`;
    return url;
  }
  if (imageKey.startsWith('.')) {
    return imageKey;
  }
  return productImages[imageKey] || defaultProductImage;
};

/**
 * Фото товара всегда заполняет рамку целиком, без белых полей.
 * У лапши фото на белом: белый фон растворяем в тёплой подложке (PHOTO_BACKDROP).
 */
export const PHOTO_BACKDROP = 'bg-[#F6E1B8]';
export const photoFitClass = (product: Product): string => {
  // Своих фото у соусов пока нет: общая плошка с соусом по центру подложки
  if (product.category === 'sauces') return 'object-contain p-[27%] mix-blend-multiply';
  if (product.category === 'wok' && product.image.startsWith('/images/goods/')) return 'object-cover mix-blend-multiply';
  return product.category === 'pizza' ? 'object-cover object-bottom' : 'object-cover';
};

export const getProductImageForProduct = (product: Product): string => {
  const imageKey = product.image;
  if (product.category === 'sauces' && !imageKey.startsWith('/')) return saucesCategoryImage;
  if (!imageKey) return defaultProductImage;
  if (imageKey.startsWith('http')) return imageKey;
  if (imageKey.startsWith('/')) {
    const base = import.meta.env.BASE_URL || '/';
    return `${base.replace(/\/$/, '')}/${imageKey.replace(/^\//, '')}`;
  }
  if (imageKey.startsWith('.')) return imageKey;
  return productImages[imageKey] || defaultProductImage;
};

export const getCategoryImage = (imageKey: string): string => {
  return categoryImages[imageKey] || rollsCategoryImage;
};
