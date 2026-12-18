import { useState } from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import BgWord from '../ui/BgWord';
import FilterTabs from '../menu/FilterTabs';
import PizzaCard from '../menu/PizzaCard';
import PopularBanner from '../menu/PopularBanner';
import { categories, pizzas } from '../../data/menu';

const FIRST_ROW = 4;

function PizzaGrid({ items, onAddToCart }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-4 lg:gap-x-[22px]">
      {items.map((pizza) => (
        <PizzaCard key={pizza.id} pizza={pizza} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default function Menu({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('Show All');

  const visible =
    activeCategory === 'Show All' ? pizzas : pizzas.filter((pizza) => pizza.category === activeCategory);
  const firstRow = visible.slice(0, FIRST_ROW);
  const rest = visible.slice(FIRST_ROW);

  return (
    <section id="menu" className="relative scroll-mt-4 pt-24 md:pt-[140px]">
      <BgWord className="left-0 top-[150px] hidden lg:block">Menu</BgWord>
      <BgWord className="right-[1%] top-[670px] hidden lg:block">Menu</BgWord>
      <BgWord className="left-0 top-[1090px] hidden lg:block">Menu</BgWord>

      <Container className="relative">
        <SectionTitle className="text-center">Menu</SectionTitle>
        <FilterTabs categories={categories} active={activeCategory} onChange={setActiveCategory} />

        <PizzaGrid items={firstRow} onAddToCart={onAddToCart} />
        <PopularBanner />
        {rest.length > 0 && <PizzaGrid items={rest} onAddToCart={onAddToCart} />}
      </Container>
    </section>
  );
}
