import { IMG } from '../data/images';
import { EXPERIENCES } from '../data/content';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { ImageReveal, Reveal, SplitText } from '../components/ui/Motion';
import { useTitle } from '../hooks';

export default function Experiences() {
  useTitle('Experiences');
  return (
    <>
      <PageHero img={IMG.poolBay} title="Experiences" text="Days shaped by water, warmth and very good food." />
      {EXPERIENCES.map((e, i) => (
        <section key={e.id} id={e.id} className={`section exp-row ${i % 2 ? 'tint flip' : ''}`}>
          <div className="wrap split">
            <ImageReveal img={e.image} />
            <div>
              <SplitText text={e.name} />
              <Reveal><p className="lead">{e.short}</p><p>{e.long}</p><p className="hours">{e.hours}</p></Reveal>
              <Button to={`/contact?subject=${encodeURIComponent(e.name)}`} variant="dark">Enquire about {e.name.toLowerCase()}</Button>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
