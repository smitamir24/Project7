import { useState } from 'react';
import Button from '../ui/Button';
import SizePicker from './SizePicker';
import QuantityStepper from './QuantityStepper';
import { sizes } from '../../data/menu';

const formatPrice = (value) => value.toFixed(2).replace('.', ',');

export default function PizzaCard({ pizza, onAddToCart }) {
  const { id, name, image, filling, price } = pizza;
  const [size, setSize] = useState(sizes[1]);
  const [quantity, setQuantity] = useState(1);

  const handleOrder = () => {
    onAddToCart?.({ id, name, size, quantity });
    setQuantity(1);
  };

  return (
    <article className="relative mt-12 rounded-[22px] bg-card px-3 pb-4 pt-[74px] text-center md:mt-[60px] md:rounded-[30px] md:px-6 md:pb-6 md:pt-[118px]">
      <img
        src={image}
        alt={`${name} pizza`}
        loading="lazy"
        className="absolute left-1/2 top-[-40px] w-[104px] -translate-x-1/2 drop-shadow-[0_0_25px_rgba(255,138,0,0.18)] md:top-[-58px] md:w-40"
      />

      <div className="mx-auto w-full max-w-[194px]">
        <h3 className="text-lg font-medium leading-[1.1] md:text-[25px]">{name}</h3>
        <p className="mt-2 text-[10px] leading-[1.2] text-muted md:mt-3 md:text-sm">{filling}</p>

        <SizePicker sizes={sizes} value={size} onChange={setSize} className="mt-3 md:mt-5" />

        <Button variant="outline" className="mt-3 h-6 w-full text-[10px] font-normal md:mt-5 md:h-[39px] md:text-base">
          + Ingridients
        </Button>

        <div className="mt-3 flex items-center justify-between md:mt-5">
          <p className="text-base font-medium md:text-[25px]">
            {formatPrice(price * quantity)}
            <span className="ml-0.5 align-top text-[10px] font-bold md:ml-1 md:text-[17px]">$</span>
          </p>
          <QuantityStepper value={quantity} onChange={setQuantity} />
        </div>

        <Button onClick={handleOrder} className="mt-3 h-8 w-full text-xs md:mt-4 md:h-[45px] md:text-[17.5px]">
          Order Now
        </Button>
      </div>
    </article>
  );
}
