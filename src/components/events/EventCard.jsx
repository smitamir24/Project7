import Button from '../ui/Button';

export default function EventCard({ title, image, className = '', onMore }) {
  return (
    <article className={`relative h-[150px] overflow-hidden rounded-[20px] md:h-[260px] md:rounded-[30px] ${className}`}>
      <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="scrim absolute inset-0" />

      <div className="relative flex h-full flex-col justify-between px-4 pb-4 pt-5 md:px-[27px] md:pb-[33px] md:pt-[87px]">
        <h3 className="max-w-[172px] text-sm font-medium leading-[1.085] text-white md:text-[25px]">{title}</h3>
        <Button onClick={onMore} className="h-7 w-full max-w-[204px] text-xs md:h-[38px] md:text-[15.4px]">
          More
        </Button>
      </div>
    </article>
  );
}
