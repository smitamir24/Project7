export default function SectionTitle({ children, className = '' }) {
  return (
    <h2 className={`text-[40px] font-extrabold leading-[1.1] text-white md:text-[56px] xl:text-[69px] ${className}`}>
      {children}
    </h2>
  );
}
