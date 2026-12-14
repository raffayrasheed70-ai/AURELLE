import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMG } from '../data/images';
import { GALLERY, GALLERY_CATEGORIES } from '../data/content';
import PageHero from '../components/ui/PageHero';
import Photo from '../components/ui/Photo';
import Lightbox from '../components/ui/Lightbox';
import { useTitle } from '../hooks';

export default function Gallery() {
  useTitle('Gallery');
  const [cat, setCat] = useState('All');
  const [light, setLight] = useState(null);
  const list = GALLERY.filter((g) => cat === 'All' || g.category === cat);
  return (
    <>
      <PageHero img={IMG.seaPool} title="Gallery" text="A first look at the house, the water and the table." />
      <section className="section">
        <div className="wrap">
          <div className="chips center" role="group" aria-label="Photo category">
            {GALLERY_CATEGORIES.map((c) => <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <motion.div layout className="gallery-grid">
            <AnimatePresence mode="popLayout">
              {list.map((img, i) => (
                <motion.button type="button" layout key={img.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setLight(i)} aria-label={`View larger: ${img.alt}`}>
                  <Photo img={img} sizes="(max-width: 760px) 50vw, 25vw" />
                  <span>{img.category}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      {light !== null && <Lightbox images={list} index={light} setIndex={setLight} />}
    </>
  );
}
