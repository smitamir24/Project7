// Все картинки лежат в public/images
const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const images = {
  heroMain: img('hero-main.png'),
  heroCooking: img('hero-cooking.png'),
  pizzaFloat: img('pizza-float.png'),
  friesFloat: img('fries-float.png'),
  lightning: img('lightning.png'),

  popularBanner: img('banner-popular.png'),

  // Временные заглушки: замените на event-*.png, когда скачаете остальные фото
  eventCooking: img('event-kitchen.png'),
  eventBlog: img('event-two-pizza.png'),
  eventTwoPizza: img('event-two-pizza.png'),
  eventKitchen: img('event-kitchen.png'),
  eventCoffee: img('event-kitchen.png'),
  eventInstagram: img('event-two-pizza.png'),
  eventChoose: img('event-kitchen.png'),

  // Декор (появится на экранах шире 1400px, когда добавите файлы)
  decoEgg: img('deco-egg.png'),
  decoBurrito: img('deco-burrito.png'),
  decoCoffee: img('deco-coffee.png'),

  // Временные заглушки: замените на about-1…5.png позже
  about1: img('pizza-1.png'),
  about2: img('pizza-1.png'),
  about3: img('pizza-1.png'),
  about4: img('pizza-1.png'),
  about5: img('pizza-1.png'),
  aboutMain: img('about-main.png'),
};

// Все 8 пицц в меню используют одно фото
export const pizzaImages = Array(8).fill(img('pizza-1.png'));
