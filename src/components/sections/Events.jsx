import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import BgWord from '../ui/BgWord';
import EventCard from '../events/EventCard';
import { eventCards } from '../../data/events';
import { images } from '../../data/images';

export default function Events() {
  return (
    <section id="events" className="relative scroll-mt-4 pt-24 md:pt-[120px]">
      <BgWord className="left-[4%] top-[20px] hidden lg:block">Events</BgWord>
      <BgWord className="right-[4%] bottom-[-10px] hidden lg:block">Events</BgWord>

      {/* Декор по краям — только на очень широких экранах */}
      <img src={images.decoEgg} alt="" className="absolute left-[-25px] top-[250px] z-10 hidden w-[218px] -rotate-[14deg] drop-shadow-[0_11px_17px_rgba(17,8,0,0.48)] min-[1400px]:block" />
      <img src={images.decoBurrito} alt="" className="absolute right-[-25px] top-[366px] z-10 hidden w-[258px] rotate-[170deg] -scale-y-100 drop-shadow-[0_11px_17px_rgba(17,8,0,0.48)] min-[1400px]:block" />
      <img src={images.decoCoffee} alt="" className="absolute bottom-[20px] left-[19px] z-10 hidden w-[200px] rotate-[3.8deg] min-[1400px]:block" />

      <Container className="relative grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-12 lg:gap-[25px]">
        <div className="col-span-2 mb-4 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:mb-0 lg:self-end lg:text-right">
          <SectionTitle>Events</SectionTitle>
          <p className="mt-3 max-w-[427px] text-base leading-[1.36] text-muted md:text-[19.5px] lg:ml-auto">
            There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!
          </p>
        </div>

        {eventCards.map((card) => (
          <EventCard key={card.id} {...card} />
        ))}
      </Container>
    </section>
  );
}
