import { useState } from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { BagIcon, BurgerIcon, CloseIcon } from '../icons/Icons';
import { navLinks } from '../../data/navigation';

function NavLink({ label, href, active = false }) {
  return (
    <a
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`relative text-[17.9px] transition ${active ? 'text-brand' : 'text-muted hover:text-white'}`}
    >
      {label}
      {active && (
        <span aria-hidden="true" className="absolute -bottom-2.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand" />
      )}
    </a>
  );
}

export default function Header({ cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Container as="header" className="relative z-30 flex items-center justify-between pt-6 md:pt-12">
      <a href="#home" className="text-brand text-[26px] font-extrabold leading-none md:text-[34px]">
        pizzashop
      </a>

      <nav aria-label="Main" className="hidden items-center gap-12 lg:flex xl:gap-[80px]">
        {navLinks.map((link, index) => (
          <NavLink key={link.label} {...link} active={index === 0} />
        ))}
      </nav>

      <div className="flex items-center gap-3 md:gap-5">
        <Button className="hidden h-10 w-[163px] text-[17.7px] lg:inline-flex">Log in</Button>

        <button
          type="button"
          aria-label={`Cart, ${cartCount} items`}
          className="bg-brand relative grid size-[30px] place-items-center rounded-full md:size-10"
        >
          <BagIcon className="size-4 text-white md:size-6" />
          {cartCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-bold leading-5 text-flame">
              {cartCount}
            </span>
          )}
        </button>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="text-brand grid size-8 place-items-center lg:hidden"
        >
          {menuOpen ? <CloseIcon className="size-6 text-amber-400" /> : <BurgerIcon className="size-6 text-amber-400" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-5 top-full z-40 mt-3 rounded-2xl bg-card p-5 shadow-glow md:inset-x-8 lg:hidden"
        >
          <ul className="flex flex-col gap-4 text-lg">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setMenuOpen(false)} className="block text-muted hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button className="mt-5 h-11 w-full" onClick={() => setMenuOpen(false)}>
            Log in
          </Button>
        </div>
      )}
    </Container>
  );
}
