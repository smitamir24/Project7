export default function SizePicker({ sizes, value, onChange, className = '' }) {
  return (
    <div role="radiogroup" aria-label="Pizza size, cm" className={`flex justify-between ${className}`}>
      {sizes.map((size) => {
        const active = size === value;
        return (
          <button
            key={size}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(size)}
            className={`grid size-7 place-items-center rounded-full border text-[10px] transition md:size-10 md:text-sm ${
              active ? 'bg-brand border-transparent text-white' : 'border-white/20 text-muted hover:border-flame'
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
