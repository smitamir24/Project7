const variants = {
  primary: 'bg-brand text-white shadow-[0_8px_34px_rgba(255,107,0,0.15)]',
  outline: 'border-[1.5px] border-flame text-brand',
  dark: 'bg-card text-white shadow-[0_9px_40px_rgba(255,107,0,0.06)]',
};

export default function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-full font-medium transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
