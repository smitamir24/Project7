import Container from '../ui/Container';
import FooterColumn from './FooterColumn';
import { FacebookIcon, InstagramIcon, TwitterIcon } from '../icons/Icons';
import { footerColumns } from '../../data/navigation';

const socials = [
  { label: 'Instagram', href: '#', Icon: InstagramIcon },
  { label: 'Twitter', href: '#', Icon: TwitterIcon },
  { label: 'Facebook', href: '#', Icon: FacebookIcon },
];

export default function Footer() {
  return (
    <footer className="bg-footer mt-24 md:mt-[160px]">
      <Container className="py-12 md:py-[70px]">
        <div className="flex flex-col gap-10 lg:flex-row">
          <a href="#home" className="text-brand self-start text-[26px] font-extrabold leading-none md:text-[30px] lg:w-[356px]">
            pizzashop
          </a>

          <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-4 lg:grid-cols-[134px_170px_109px_98px] lg:gap-x-[84px]">
            {footerColumns.map((column) => (
              <FooterColumn key={column.title} {...column} />
            ))}
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 md:mt-[84px]">
          <a href="tel:+79373335533" className="text-brand text-base md:text-[20.9px]">
            +7 (937) 333-55-33
          </a>
          <ul className="flex items-center gap-3 text-[#ff7a2e] md:gap-4">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} className="block transition hover:text-amber-400">
                  <Icon className="size-6 md:size-[26px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
