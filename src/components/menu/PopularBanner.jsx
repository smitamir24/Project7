import { images } from '../../data/images';

export default function PopularBanner() {
  return (
    <div className="relative my-10 grid h-[120px] place-items-center overflow-hidden rounded-[20px] md:my-[66px] md:h-[286px] md:rounded-[34px]">
      <img src={images.popularBanner} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="scrim absolute inset-0" />
      <h3 className="relative px-4 text-center text-xl font-medium text-white [text-shadow:0_11px_10px_rgba(14,4,4,0.38)] md:text-[44px]">
        MOST POPULAR PIZZA
      </h3>
    </div>
  );
}
