import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { IMG } from '../data/images';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { ImageReveal, Reveal, SplitText } from '../components/ui/Motion';
import { useTitle } from '../hooks';

const TIMELINE = [
  ['1962', 'A family house', 'The first six rooms open in a whitewashed villa above the cove.'],
  ['1987', 'The gardens', 'Terraces of citrus and olive are planted; many still supply the kitchen.'],
  ['2004', 'Maré opens', 'A small restaurant on the rocks grows into the heart of the house.'],
  ['2018', 'The spa', 'Treatment suites and a hammam are carved into the hillside.'],
  ['2025', 'AURELLE today', 'A careful restoration brings forty-eight rooms, suites and villas.'],
];
const VALUES = [
  ['Our mission', 'To give every guest the rare feeling of having nothing to arrange.'],
  ['Attention', 'We notice what you enjoy and offer it before you ask.'],
  ['Place', 'Our stone, linen and produce come from the coast around us.'],
  ['Restraint', 'Comfort first. Nothing is added that does not earn its place.'],
];

export default function About() {
  useTitle('About us');
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <>
      <PageHero img={IMG.exteriorMountain} title="Our Story" text="Sixty years of welcoming people to the same stretch of coast." />
      <section className="section">
        <div className="wrap split">
          <div>
            <SplitText text="Hospitality without performance" />
            <Reveal><p className="lead">AURELLE began as a family home that could not stop inviting people to stay.</p><p>That instinct still guides us. Luxury, to us, is a warm towel before you think of it, a table held by the window, and silence when you want it.</p></Reveal>
          </div>
          <ImageReveal img={IMG.reception} className="arch" />
        </div>
      </section>
      <section className="section tint">
        <div className="wrap values">
          {VALUES.map(([t, d], i) => <Reveal key={t} delay={i * 0.1}><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </section>
      <section className="section">
        <div className="wrap photo-trio">
          <ImageReveal img={IMG.lounge} /><ImageReveal img={IMG.resortLake} /><ImageReveal img={IMG.palmsPool} />
        </div>
      </section>
      <section className="section dark">
        <div className="wrap narrow">
          <SplitText text="The years between" />
          <ol className="timeline" ref={ref}>
            <motion.span className="timeline-line" style={{ scaleY: line }} aria-hidden="true" />
            {TIMELINE.map(([y, t, d]) => <Reveal as="li" key={y}><time>{y}</time><h3>{t}</h3><p>{d}</p></Reveal>)}
          </ol>
          <Button to="/booking">Begin your own chapter</Button>
        </div>
      </section>
    </>
  );
}
