export default function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-base font-normal text-muted md:text-[19.6px]">{title}</h3>
      <ul className="mt-4 space-y-2.5 md:mt-[22px] md:space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="text-sm text-[#515151] transition hover:text-muted md:text-[17.7px]">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
