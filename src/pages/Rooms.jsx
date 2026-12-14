import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { IMG } from '../data/images';
import { ROOMS } from '../data/rooms';
import { rateFor } from '../services/api';
import { money } from '../services/dates';
import PageHero from '../components/ui/PageHero';
import RoomCard from '../components/ui/RoomCard';
import Button from '../components/ui/Button';
import Field from '../components/ui/Field';
import { useTitle } from '../hooks';

export default function Rooms() {
  useTitle('Rooms & Suites');
  const [params, setParams] = useSearchParams();
  const f = { type: params.get('type') || 'All', guests: Number(params.get('guests')) || 1, view: params.get('view') || 'Any', max: Number(params.get('max')) || 1500, sort: params.get('sort') || 'featured' };
  const set = (key, value) => setParams((p) => { const n = new URLSearchParams(p); n.set(key, value); return n; }, { replace: true });
  const list = ROOMS
    .filter((r) => (f.type === 'All' || r.category === f.type) && r.guests >= f.guests && (f.view === 'Any' || r.view === f.view) && rateFor(r.slug) <= f.max)
    .sort((a, b) => (f.sort === 'low' ? rateFor(a.slug) - rateFor(b.slug) : f.sort === 'high' ? rateFor(b.slug) - rateFor(a.slug) : f.sort === 'size' ? b.size - a.size : 0));
  return (
    <>
      <PageHero img={IMG.presidential} title="Rooms & Suites" text="Forty-eight keys, each one quiet, generous and facing something beautiful." />
      <section className="section">
        <div className="wrap">
          <div className="filters">
            <div className="chips" role="group" aria-label="Room type">
              {['All', 'Room', 'Suite', 'Villa'].map((t) => <button type="button" key={t} aria-pressed={f.type === t} onClick={() => set('type', t)}>{t === 'All' ? 'All' : `${t}s`}</button>)}
            </div>
            <Field as="select" label="Guests" value={f.guests} onChange={(e) => set('guests', e.target.value)}>
              {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+</option>)}
            </Field>
            <Field as="select" label="View" value={f.view} onChange={(e) => set('view', e.target.value)}>
              {['Any', 'Ocean', 'Garden', 'Pool', 'City'].map((v) => <option key={v}>{v}</option>)}
            </Field>
            <Field label={`Up to ${money(f.max)} a night`} type="range" min="300" max="1500" step="50" value={f.max} onChange={(e) => set('max', e.target.value)} />
            <Field as="select" label="Sort by" value={f.sort} onChange={(e) => set('sort', e.target.value)}>
              <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="size">Largest first</option>
            </Field>
          </div>
          <p className="result-count" role="status">{list.length} {list.length === 1 ? 'room' : 'rooms'} available to explore</p>
          {list.length === 0 ? (
            <div className="empty"><h3>No rooms match these filters</h3><p>Raise the nightly limit or choose another view.</p><Button variant="dark" onClick={() => setParams({}, { replace: true })}>Clear filters</Button></div>
          ) : (
            <div className="room-grid">
              <AnimatePresence mode="popLayout">
                {list.map((r) => <motion.div key={r.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><RoomCard room={r} /></motion.div>)}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
