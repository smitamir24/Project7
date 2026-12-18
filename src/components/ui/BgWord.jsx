// Огромное декоративное слово на фоне секции (рукописный шрифт)
export default function BgWord({ children, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none whitespace-nowrap font-script text-[110px] leading-[1.095] text-ghost md:text-[210px] ${className}`}
    >
      {children}
    </span>
  );
}
