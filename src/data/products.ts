import { IProduct } from '../types';

export const PRODUCTS: IProduct[] = [
  {
    id: 1,
    name: 'Sauce Labs Backpack',
    description:
      'carry.allTheThings() with the sleek, streamlined Sly Pack that melds ...',
    price: 29.99,
    imageUrl: '/static/media/sauce-backpack-1200x1500.0a0b85a3.jpg',
  },
  {
    id: 2,
    name: 'Sauce Labs Bike Light',
    description:
      "A red light isn't the desired state in testing but it sure helps ...",
    price: 9.99,
    imageUrl: '/static/media/bike-light-1200x1500.37c843b0.jpg',
  },
  {
    id: 3,
    name: 'Sauce Labs Bolt T-Shirt',
    description:
      "Get your testing superhero on with the Sauce Labs bolt T-shirt ...",
    price: 15.99,
    imageUrl: '/static/media/bolt-shirt-1200x1500.c2599ac5.jpg',
  },
  {
    id: 4,
    name: 'Sauce Labs Fleece Jacket',
    description:
      "It's not every day that you come across a midweight quarter-zip fleece ...",
    price: 49.99,
    imageUrl: '/static/media/sauce-pullover-1200x1500.51d7ffaf.jpg',
  },
  {
    id: 5,
    name: 'Sauce Labs Onesie',
    description: "Rib snap infant onesie for the junior automation engineer ...",
    price: 7.99,
    imageUrl: '/static/media/red-onesie-1200x1500.2ec615b2.jpg',
  },
  {
    id: 6,
    name: 'Test.allTheThings() T-Shirt (Red)',
    description:
      "This classic Sauce Labs t-shirt is perfect to wear when ...",
    price: 15.99,
    imageUrl: '/static/media/red-tatt-1200x1500.30dadef4.jpg',
  },
];

export const TOTAL_PRODUCT_COUNT = PRODUCTS.length;

export const getProductByName = (name: string): IProduct | undefined =>
  PRODUCTS.find((p) => p.name === name);

export const getProductByPrice = (price: number): IProduct | undefined =>
  PRODUCTS.find((p) => p.price === price);

export const CHEAPEST_PRODUCT = PRODUCTS.reduce((min, p) =>
  p.price < min.price ? p : min,
);

export const MOST_EXPENSIVE_PRODUCT = PRODUCTS.reduce((max, p) =>
  p.price > max.price ? p : max,
);
