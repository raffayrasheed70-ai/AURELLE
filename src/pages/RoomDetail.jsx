import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Navigation, Thumbs } from 'swiper/modules';
import { Check, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import 'swiper/css';
import { AMENITIES, ROOMS, getRoom } from '../data/rooms';
import { availableUnits, quote, rateFor } from '../services/api';
import { addDays, money, todayISO } from '../services/dates';
import Photo from '../components/ui/Photo';
import RoomCard from '../components/ui/RoomCard';
import Button from '../components/ui/Button';
import Field from '../components/ui/Field';
import Lightbox from '../components/ui/Lightbox';
import { useTitle } from '../hooks';
import NotFound from './NotFound';

function Detail({ room }) {
  useTitle(room.name);
  const [thumbs, setThumbs] = useState(null);
  const [light, setLight] = useState(null);
  const [stay, setStay] = useState({ checkIn: addDays(todayISO(), 7), checkOut: addDays(todayISO(), 9), adults: 2 });
  const valid = stay.checkIn >= todayISO() && stay.checkOut > stay.checkIn;
  const units = valid ? availableUnits(room.slug, stay.checkIn, stay.checkOut) : 0;
  const q = valid ? quote({ room: room.slug, ...stay }) : null;
  const similar = ROOMS.filter((r) => r.slug !== room.slug)
    .sort((a, b) => Number(b.category === room.category) - Number(a.category === room.category) || Math.abs(a.price - room.price) - Math.abs(b.price - room.price))
    .slice(0, 2);
  return (
    <div className="detail wrap">
      <p className="crumbs"><Link to="/rooms">Rooms &amp; Suites</Link> / <span>{room.name}</span></p>
      <h1>{room.name}</h1>
      <div className="detail-gallery">
        <Swiper modules={[A11y, Navigation, Thumbs]} thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }} navigation={{ prevEl: '.g-prev', nextEl: '.g-next' }}>
          {room.images.map((img, i) => (
            <SwiperSlide key={img.id}>
              <Photo img={img} sizes="100vw" priority={i === 0} />
              <button type="button" className="expand" onClick={() => setLight(i)} aria-label="View full screen"><Expand size={18} /></button>
            </SwiperSlide>
          ))}
        </Swiper>
        <button type="button" className="g-prev" aria-label="Previous photo"><ChevronLeft /></button>
        <button type="button" className="g-next" aria-label="Next photo"><ChevronRight /></button>
      </div>
      <Swiper className="thumbs" modules={[Thumbs]} onSwiper={setThumbs} slidesPerView={4} spaceBetween={10} watchSlidesProgress>
        {room.images.map((img) => <SwiperSlide key={img.id}><button type="button" aria-label={`Show: ${img.alt}`}><Photo img={img} sizes="25vw" width={600} /></button></SwiperSlide>)}
      </Swiper>

      <div className="detail-body">
        <div>
          <p className="lead">{room.long}</p>
          <dl className="facts">
            <div><dt>Room size</dt><dd>{room.size} m²</dd></div>
            <div><dt>Guests</dt><dd>Up to {room.guests}</dd></div>
            <div><dt>View</dt><dd>{room.view}</dd></div>
            <div><dt>Nightly rate</dt><dd>{money(rateFor(room.slug))}</dd></div>
          </dl>
          <h2>Amenities</h2>
          <ul className="amenities">{[...room.extras, ...AMENITIES].map((a) => <li key={a}><Check size={16} aria-hidden="true" />{a}</li>)}</ul>
        </div>
        <aside className="panel">
          <h2>Check availability</h2>
          <Field label="Check-in" type="date" min={todayISO()} value={stay.checkIn}
            onChange={(e) => { const v = e.target.value; setStay((s) => ({ ...s, checkIn: v, checkOut: v && s.checkOut <= v ? addDays(v, 1) : s.checkOut })); }} />
          <Field label="Check-out" type="date" min={stay.checkIn ? addDays(stay.checkIn, 1) : todayISO()} value={stay.checkOut} onChange={(e) => setStay({ ...stay, checkOut: e.target.value })} />
          <Field as="select" label="Adults" value={stay.adults} onChange={(e) => setStay({ ...stay, adults: Number(e.target.value) })}>
            {Array.from({ length: room.guests }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
          </Field>
          <p role="status" className={units ? 'available' : 'unavailable'}>
            {!valid ? 'Choose a check-in date from today and a later check-out.' : units ? `Available: ${units} left for your dates` : 'Fully booked for these dates'}
          </p>
          {q && <div className="sum"><span>{q.nights} {q.nights === 1 ? 'night' : 'nights'} with tax</span><strong>{money(q.total)}</strong></div>}
          {units > 0
            ? <Button to={`/booking?room=${room.slug}&checkIn=${stay.checkIn}&checkOut=${stay.checkOut}&adults=${stay.adults}`}>Book Now</Button>
            : <Button disabled>Book Now</Button>}
        </aside>
      </div>

      <section className="similar">
        <h2>Similar rooms</h2>
        <div className="room-grid">{similar.map((r) => <RoomCard key={r.slug} room={r} />)}</div>
      </section>
      {light !== null && <Lightbox images={room.images} index={light} setIndex={setLight} />}
    </div>
  );
}

export default function RoomDetail() {
  const { slug } = useParams();
  const room = getRoom(slug);
  return room ? <Detail key={slug} room={room} /> : <NotFound />;
}
