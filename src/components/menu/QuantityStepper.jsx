export default function QuantityStepper({ value, onChange, min = 1, max = 20 }) {
  return (
    <div className="flex items-center gap-1.5 md:gap-[11px]">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="grid size-4 place-items-center rounded-full border border-white/25 text-xs leading-none text-muted transition hover:border-flame disabled:opacity-40 md:size-[23px] md:text-[17px]"
      >
        −
      </button>
      <span aria-live="polite" className="min-w-3 text-center text-base text-muted md:text-[23px]">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="bg-brand grid size-4 place-items-center rounded-full text-xs leading-none text-white transition hover:brightness-110 disabled:opacity-40 md:size-[23px] md:text-[17px]"
      >
        +
      </button>
    </div>
  );
}
