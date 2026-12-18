import { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Menu from './components/sections/Menu';
import Events from './components/sections/Events';
import About from './components/sections/About';

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  // Карточка пиццы передаёт сюда выбранное количество через props
  const handleAddToCart = (item) => setCartCount((count) => count + item.quantity);

  return (
    <div className="relative overflow-x-clip font-sans">
      <Header cartCount={cartCount} />
      <main>
        <Hero />
        <Menu onAddToCart={handleAddToCart} />
        <Events />
        <About />
      </main>
      <Footer />
    </div>
  );
}
