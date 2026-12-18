import Container from '../ui/Container';
import Button from '../ui/Button';
import BgWord from '../ui/BgWord';
import { PlayIcon } from '../icons/Icons';
import { images } from '../../data/images';

export default function Hero() {
  return (
    <section id="home" className="relative scroll-mt-4 pt-10 md:pt-16">
      <BgWord className="left-[8%] top-16 hidden md:block">Pizza</BgWord>
      <BgWord className="right-[-2%] top-0 hidden lg:block lg:text-[190px]">Pizza</BgWord>

      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        {/* Текст */}
        <div className="relative z-10">
          <h1 className="text-[40px] font-extrabold leading-[1.1] text-white md:text-[56px] xl:text-[69px]">
            The Fastest
            <br />
            Pizza
            <span className="mx-2 inline-block h-[1em] w-[0.6em] rotate-[30deg] align-middle">
              <img src={images.lightning} alt="" className="size-full object-contain" />
            </span>
            Delivery
          </h1>

          <p className="mt-6 max-w-[411px] text-base leading-[1.5] text-muted md:text-[19.5px]">
            We will deliver juicy pizza for your family in 30 minutes, if the courier is late -{' '}
            <span className="text-white">pizza is free</span>!
          </p>

          <div className="mt-8 md:mt-10">
            <p className="text-base text-muted md:text-[19.5px]">Cooking process:</p>
            <div className="relative mt-3 w-[272px] max-w-full">
              <img
                src={images.heroCooking}
                alt="Chef preparing a pizza"
                className="aspect-[272/193] w-full rounded-[23px] object-cover shadow-[0_4px_29px_rgba(255,78,21,0.1)]"
              />
              <button
                type="button"
                aria-label="Play cooking video"
                className="absolute left-1/2 top-1/2 grid size-[60px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 md:size-[81px]"
              >
                <PlayIcon className="ml-1 size-5 md:size-7" />
              </button>
            </div>
          </div>

          <div className="mt-10 flex md:mt-14">
            <Button className="relative z-10 h-11 w-[164px] text-base md:h-[62px] md:w-[230px] md:text-[22px]">
              To order
            </Button>
            <Button
              variant="outline"
              className="-ml-[52px] h-11 w-[166px] pl-[52px] text-sm md:-ml-[73px] md:h-[62px] md:w-[232px] md:pl-[73px] md:text-[18.8px]"
            >
              Pizza-Menu
            </Button>
          </div>
        </div>

        {/* Картинка: на мобильных идёт первой */}
        <div className="order-first mx-auto w-[243px] md:w-[360px] lg:order-none lg:ml-auto lg:mr-0 lg:w-[456px]">
          <div className="relative">
            <img
              src={images.heroMain}
              alt="Pepperoni pizza on an orange table"
              className="shadow-glow aspect-[456/684] w-full rounded-[28px] object-cover md:rounded-[46px]"
            />
            <img
              src={images.pizzaFloat}
              alt=""
              className="absolute left-[73%] top-[-18.6%] w-[59%] rotate-[4.2deg] drop-shadow-[0_11px_17px_rgba(17,8,0,0.48)]"
            />
            <img
              src={images.friesFloat}
              alt=""
              className="absolute left-[-33%] top-[84.5%] w-[58%] -rotate-[15deg] drop-shadow-[-2px_-15px_17px_rgba(17,8,0,0.48)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
