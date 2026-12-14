import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Star, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import 'swiper/css';
import 'swiper/css/pagination';
import { IMG } from '../data/images';
import { ROOMS } from '../data/rooms';
import { EXPERIENCES, TESTIMONIALS, OFFERS, GALLERY, MENU } from '../data/content';
import Photo from '../components/ui/Photo';
import Button from '../components/ui/Button';
import RoomCard from '../components/ui/RoomCard';
import Newsletter from '../components/ui/Newsletter';
import Lightbox from '../components/ui/Lightbox';
import Modal from '../components/ui/Modal';
import { ImageReveal, Reveal, SplitText, Tilt } from '../components/ui/Motion';
import { HeroSculpture } from '../components/three/Lazy3D';
import SuiteExperience from '../components/home/SuiteExperience';
import { useReducedMotionPref, useTitle } from '../hooks';

function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  useEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.to('.hero-media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);
  return (
    <header className="hero" ref={ref}>
      <div className="hero-media"><Photo img={IMG.hero} sizes="100vw" width={2200} priority /></div>
      <HeroSculpture />
      <div className="wrap hero-copy">
        <SplitText as="h1" text="A World Beyond Ordinary" delay={0.3} />
        <Reveal delay={0.8}>
          <p>Discover exceptional hospitality, timeless elegance, and unforgettable moments.</p>
          <div className="actions">
            <Button to="/rooms">Explore Rooms</Button>
            <Button to="/about" variant="outline">Discover Our Story</Button>
          </div>
        </Reveal>
      </div>
      <a className="scroll-cue" href="#welcome" aria-label="Scroll to welcome section"><ArrowDown size={20} /></a>
    </header>
  );
}

function MenuModal({ onClose }) {
  return (
    <Modal label="Maré dinner menu" className="menu-modal" onClose={onClose}>
      <h2>Maré</h2>
      <p>Dinner, served 7:00 pm to 11:00 pm. Sample menu.</p>
      {MENU.map((m) => (
        <section key={m.course}>
          <h3>{m.course}</h3>
          <ul>{m.items.map(([n, p]) => <li key={n}><span>{n}</span><span>${p}</span></li>)}</ul>
        </section>
      ))}
    </Modal>
  );
}

export default function Home() {
  useTitle('');
  const [light, setLight] = useState(null);
  const [menu, setMenu] = useState(false);
  const reduced = useReducedMotionPref();
  const gallery = GALLERY.slice(0, 12).filter((_, i) => i % 2 === 0);
  return (
    <>
      <Hero />

      <section className="section welcome" id="welcome">
        <div className="wrap split">
          <ImageReveal img={IMG.lobby} className="arch" />
          <div>
            <SplitText text="Welcome to AURELLE" />
            <Reveal><p className="lead">A house on the coast where the day has no schedule but yours.</p></Reveal>
            <Reveal delay={0.15}><p>Set between cliff gardens and open sea, AURELLE brings together 48 rooms, suites and villas, a candle-lit restaurant and a spa carved into the hillside. Our team learns how you like to live, then quietly arranges it.</p></Reveal>
            <Reveal delay={0.25}><Button to="/about" variant="dark">Learn More</Button></Reveal>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="section-head"><SplitText text="Featured Rooms & Suites" /><Link className="text-link" to="/rooms">See all rooms</Link></div>
          <div className="room-grid">{ROOMS.slice(0, 4).map((r, i) => <Reveal key={r.slug} delay={(i % 2) * 0.12}><RoomCard room={r} /></Reveal>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><SplitText text="Our Experiences" /><Link className="text-link" to="/experiences">All experiences</Link></div>
          <div className="exp-grid">
            {EXPERIENCES.filter((e) => e.id !== 'fitness').map((e, i) => (
              <Reveal key={e.id} delay={i * 0.1}>
                <Tilt>
                  <Link to={`/experiences#${e.id}`} className="exp-card">
                    <Photo img={e.image} sizes="(max-width: 760px) 100vw, 25vw" />
                    <div><h3>{e.name}</h3><p>{e.short}</p></div>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="dining dark">
        <ImageReveal img={IMG.diningDim} className="dining-photo" />
        <div className="dining-copy">
          <SplitText text="Dinner at Maré" />
          <Reveal><p>Our restaurant opens onto the water at dusk. The menu follows the boats and the kitchen garden, and the cellar holds four hundred labels chosen by our sommelier.</p></Reveal>
          <Reveal delay={0.1}>
            <dl>
              <div><dt>Tasting menu</dt><dd>Seven courses, nightly</dd></div>
              <div><dt>Chef’s table</dt><dd>Eight seats beside the kitchen</dd></div>
              <div><dt>Private dining</dt><dd>On the terrace or in the cellar</dd></div>
            </dl>
          </Reveal>
          <Reveal delay={0.2}><Button onClick={() => setMenu(true)}>View Menu</Button></Reveal>
          <Reveal delay={0.25}><div className="dining-inset"><Photo img={IMG.diningLong} sizes="30vw" /></div></Reveal>
        </div>
      </section>

      <SuiteExperience />

      <section className="section testimonials">
        <div className="wrap narrow">
          <SplitText text="From our guests" />
          <p className="note">Sample reviews for design preview.</p>
          <Swiper modules={[A11y, Autoplay, Pagination, Navigation]} autoHeight speed={reduced ? 0 : 900} loop
            autoplay={reduced ? false : { delay: 6000, pauseOnMouseEnter: true }} pagination={{ clickable: true }}
            navigation={{ prevEl: '.t-prev', nextEl: '.t-next' }}>
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name}>
                <figure>
                  <div className="stars" role="img" aria-label={`${t.stars} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill={i < t.stars ? 'currentColor' : 'none'} />)}
                  </div>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption><strong>{t.name}</strong><span>{t.country}</span></figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="slider-arrows">
            <button type="button" className="t-prev" aria-label="Previous review"><ChevronLeft /></button>
            <button type="button" className="t-next" aria-label="Next review"><ChevronRight /></button>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="section-head"><SplitText text="Special Offers" /></div>
          <div className="offer-grid">
            {OFFERS.map((o, i) => (
              <Reveal key={o.id} delay={i * 0.12}>
                <article className="offer">
                  <Photo img={o.image} sizes="(max-width: 760px) 100vw, 33vw" />
                  <div>
                    <h3>{o.name}</h3>
                    <p>{o.text}</p>
                    <p className="offer-terms">Save {o.discount * 100}% on stays of {o.minNights} nights or more</p>
                    <Button to={`/booking?offer=${o.id}`} variant="dark">Reserve this offer</Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><SplitText text="Gallery" /><Link className="text-link" to="/gallery">Open the full gallery</Link></div>
          <div className="mosaic">
            {gallery.map((img, i) => (
              <button type="button" key={img.id} onClick={() => setLight(i)} aria-label={`View larger: ${img.alt}`}>
                <Photo img={img} sizes="(max-width: 760px) 50vw, 33vw" />
                <span>{img.category}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <Photo img={IMG.poolOcean} sizes="100vw" />
        <div className="wrap narrow">
          <SplitText text="Stay a little closer" />
          <p>Seasonal offers and quiet news from the coast, a few times a year.</p>
          <Newsletter />
        </div>
      </section>

      {light !== null && <Lightbox images={gallery} index={light} setIndex={setLight} />}
      {menu && <MenuModal onClose={() => setMenu(false)} />}
    </>
  );
}
