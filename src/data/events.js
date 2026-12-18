import { images } from './images';

// className задаёт положение карточки в сетке: 2 колонки на мобильных, 12 колонок на lg+
export const eventCards = [
  { id: 'cooking', title: 'HOW WE COOKING', image: images.eventCooking, className: 'col-span-1 lg:col-span-4' },
  { id: 'blog', title: 'OUR BLOG', image: images.eventBlog, className: 'col-span-1 lg:col-span-4' },
  { id: 'two-pizza', title: 'TWO PIZZA FOR 1 PRICE', image: images.eventTwoPizza, className: 'col-span-2 lg:col-span-6' },
  { id: 'kitchen', title: 'KITCHEN TOUR', image: images.eventKitchen, className: 'col-span-2 lg:col-span-6' },
  { id: 'coffee', title: 'FREE COFFEE FOR 3 PIZZA', image: images.eventCoffee, className: 'col-span-1 lg:col-span-4' },
  { id: 'instagram', title: 'OUR INSTAGRAM', image: images.eventInstagram, className: 'col-span-1 lg:col-span-4' },
  { id: 'choose', title: 'WHERE ARE YOU CHOOSE US?', image: images.eventChoose, className: 'col-span-2 lg:col-span-4' },
];
