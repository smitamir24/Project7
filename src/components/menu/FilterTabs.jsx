import Button from '../ui/Button';

export default function FilterTabs({ categories, active, onChange }) {
  return (
    <div
      role="group"
      aria-label="Pizza categories"
      className="mb-6 mt-8 flex flex-wrap justify-center gap-2 md:mb-10 md:mt-14 md:gap-4 lg:grid lg:grid-cols-5 lg:gap-6"
    >
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <Button
            key={category}
            variant={isActive ? 'primary' : 'dark'}
            aria-pressed={isActive}
            onClick={() => onChange(category)}
            className="h-[38px] px-4 text-sm md:h-[62px] md:px-8 md:text-xl lg:px-0"
          >
            {category}
          </Button>
        );
      })}
    </div>
  );
}
