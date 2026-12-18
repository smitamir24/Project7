import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import BgWord from '../ui/BgWord';
import { images } from '../../data/images';

const glow = 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.6)]';

// Положение пяти пицц в «коллаже» — в процентах от размера блока 490×189
const collage = [
  { src: images.about1, className: 'left-[33.8%] top-[13%] w-[36.2%]' },
  { src: images.about2, className: 'left-[2%] top-[26%] w-[30%] -rotate-[10deg]' },
  { src: images.about3, className: 'left-[70%] top-[17%] w-[30%]' },
  { src: images.about4, className: `left-[20.3%] top-[4%] w-[29.3%] ${glow}` },
  { src: images.about5, className: `left-[46.5%] top-0 w-[44.6%] ${glow}` },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-4 pt-24 md:pt-[130px]">
      <BgWord className="left-[3%] top-[40px] hidden lg:block">About</BgWord>
      <BgWord className="right-[3%] bottom-[-20px] hidden lg:block">About</BgWord>

      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        <div className="relative z-10 max-w-[490px]">
          <SectionTitle>About us</SectionTitle>
          <p className="mt-5 text-base leading-[1.36] text-muted md:text-[19.5px]">
            In just a couple of years, we have opened 6 outlets in different cities: Kazan, Chelyabinsk, Ufa, Samara,
            Izhevsk, and in the future we plan to develop the network in other major cities of Russia.
          </p>

          <div className="relative mt-8 aspect-[490/189] w-full" aria-hidden="true">
            {collage.map(({ src, className }) => (
              <img key={src} src={src} alt="" loading="lazy" className={`absolute h-auto ${className}`} />
            ))}
          </div>

          <p className="mt-8 text-base leading-[1.36] text-muted md:text-[19.5px]">
            The kitchen of each point is at least: 400-500 sq. m. meters, hundreds of employees, smoothly performing
            work in order to receive / prepare / form / deliver customer orders on time.
          </p>
        </div>

        {/* Фото повёрнуто на 90°, поэтому рамка имеет «вертикальные» пропорции */}
        <div className="order-first mx-auto w-[245px] md:w-[400px] lg:order-none lg:ml-auto lg:mr-0 lg:w-[541px]">
          <div className="relative aspect-[541/567]">
            <img
              src={images.aboutMain}
              alt="Pepperoni pizza with mushrooms, peppers and olives"
              loading="lazy"
              className="absolute left-1/2 top-1/2 h-[95.4%] w-[104.8%] -translate-x-1/2 -translate-y-1/2 -rotate-90 rounded-[34px] object-cover shadow-[-15px_21px_68px_rgba(103,25,0,0.23)]"
            />
            <img src={images.pizzaFloat} alt="" className="absolute left-[76%] top-[-21%] w-[47%] rotate-[4.2deg] drop-shadow-[0_10px_16px_rgba(17,8,0,0.48)]" />
            <img src={images.friesFloat} alt="" className="absolute left-[-27%] top-[71%] w-[47%] -rotate-[15deg] drop-shadow-[-2px_-14px_16px_rgba(17,8,0,0.48)]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
