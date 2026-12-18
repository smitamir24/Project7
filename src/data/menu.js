import { pizzaImages } from './images';

export const categories = ['Show All', 'Meat', 'Vegetarian', 'Sea products', 'Mushroom'];

export const sizes = [22, 28, 33];

const filling = 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...';

export const pizzas = [
  { id: 1, name: 'Italian', category: 'Meat', price: 8.35, image: pizzaImages[0], filling },
  { id: 2, name: 'Venecia', category: 'Sea products', price: 7.35, image: pizzaImages[1], filling },
  { id: 3, name: 'Meat', category: 'Meat', price: 9.35, image: pizzaImages[2], filling },
  { id: 4, name: 'Cheese', category: 'Vegetarian', price: 8.35, image: pizzaImages[3], filling },
  { id: 5, name: 'Argentina', category: 'Meat', price: 7.35, image: pizzaImages[4], filling },
  { id: 6, name: 'Gribnaya', category: 'Mushroom', price: 6.35, image: pizzaImages[5], filling },
  { id: 7, name: 'Tomato', category: 'Vegetarian', price: 7.35, image: pizzaImages[6], filling },
  { id: 8, name: 'Italian x2', category: 'Meat', price: 8.35, image: pizzaImages[7], filling },
];
