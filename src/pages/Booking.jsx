import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROOMS, getRoom } from '../data/rooms';
import { OFFERS } from '../data/content';
import { IMG } from '../data/images';
import { availableUnits, createBooking, quote, rateFor } from '../services/api';
import { addDays, isEmail, isPhone, money, todayISO } from '../services/dates';
import PageHero from '../components/ui/PageHero';
import Field from '../components/ui/Field';
import Button from '../components/ui/Button';
import Photo from '../components/ui/Photo';
import { useTitle } from '../hooks';

export default function Booking() {
  useTitle('Book your stay');
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [v, setV] = useState(() => ({
    checkIn: params.get('checkIn') || '', checkOut: params.get('checkOut') || '',
    adults: Number(params.get('adults')) || 2, children: 0,
    room: getRoom(params.get('room')) ? params.get('room') : ROOMS[0].slug,
    offer: OFFERS.some((o) => o.id === params.get('offer')) ? params.get('offer') : '',
    firstName: '', lastName: '', email: '', phone: '', requests: '',
  }));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const room = getRoom(v.room);
  const q = quote(v);
  const datesOk = v.checkIn >= todayISO() && v.checkOut > v.checkIn;

  const set = (k, value) => {
    setV((s) => {
      const n = { ...s, [k]: value };
      if (k === 'checkIn' && value && n.checkOut && n.checkOut <= value) n.checkOut = addDays(value, 1);
      return n;
    });
    setErrors((e) => ({ ...e, [k]: '', form: '' }));
  };
  const bind = (k, num) => ({ name: k, value: v[k], error: errors[k], onChange: (e) => set(k, num ? Number(e.target.value) : e.target.value) });

  const validate = () => {
    const e = {};
    if (!v.checkIn) e.checkIn = 'Choose a check-in date.';
    else if (v.checkIn < todayISO()) e.checkIn = 'Check-in cannot be in the past.';
    if (!v.checkOut) e.checkOut = 'Choose a check-out date.';
    else if (v.checkOut <= v.checkIn) e.checkOut = 'Check-out must be after check-in.';
    if (v.adults + v.children > room.guests) e.adults = `The ${room.name} sleeps up to ${room.guests} guests.`;
    if (!e.checkIn && !e.checkOut && availableUnits(v.room, v.checkIn, v.checkOut) < 1) e.room = 'Fully booked for these dates.';
    if (!v.firstName.trim()) e.firstName = 'Enter your first name.';
    if (!v.lastName.trim()) e.lastName = 'Enter your last name.';
    if (!isEmail(v.email)) e.email = 'Enter a valid email address.';
    if (!isPhone(v.phone)) e.phone = 'Enter a phone number with at least 7 digits.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return ev.target.querySelector(`[name="${Object.keys(e)[0]}"]`)?.focus();
    setBusy(true);
    try {
      const { firstName, lastName, ...rest } = v;
      const booking = await createBooking({ ...rest, name: `${firstName.trim()} ${lastName.trim()}` });
      navigate(`/booking/confirmation/${booking.ref}`);
    } catch (err) {
      setErrors({ form: err.message });
      setBusy(false);
    }
  };

  return (
    <>
      <PageHero img={IMG.villaDeck} title="Book your stay" text="A few details and your room is requested." />
      <section className="section">
        <form className="wrap booking" onSubmit={submit} noValidate>
          <div>
            <fieldset className="form-grid">
              <legend>Your stay</legend>
              <Field label="Check-in date" type="date" min={todayISO()} {...bind('checkIn')} />
              <Field label="Check-out date" type="date" min={v.checkIn ? addDays(v.checkIn, 1) : todayISO()} {...bind('checkOut')} />
              <Field label="Adults" as="select" {...bind('adults', true)}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</Field>
              <Field label="Children" as="select" {...bind('children', true)}>{[0, 1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}</Field>
              <Field label="Room type" as="select" {...bind('room')}>{ROOMS.map((r) => <option key={r.slug} value={r.slug}>{r.name} ({money(rateFor(r.slug))} a night)</option>)}</Field>
              <Field label="Offer" as="select" {...bind('offer')}><option value="">No offer</option>{OFFERS.map((o) => <option key={o.id} value={o.id}>{o.name} ({o.discount * 100}% off, {o.minNights}+ nights)</option>)}</Field>
            </fieldset>
            <fieldset className="form-grid">
              <legend>Guest details</legend>
              <Field label="First name" autoComplete="given-name" {...bind('firstName')} />
              <Field label="Last name" autoComplete="family-name" {...bind('lastName')} />
              <Field label="Email" type="email" autoComplete="email" {...bind('email')} />
              <Field label="Phone" type="tel" autoComplete="tel" {...bind('phone')} />
              <Field label="Special requests (optional)" as="textarea" rows="4" className="full" {...bind('requests')} />
            </fieldset>
          </div>
          <aside className="panel summary" aria-label="Price summary">
            <Photo img={room.images[0]} sizes="380px" />
            <h2>{room.name}</h2>
            {datesOk ? (
              <dl>
                <div><dt>{money(q.rate)} × {q.nights} {q.nights === 1 ? 'night' : 'nights'}</dt><dd>{money(q.subtotal)}</dd></div>
                {q.discount > 0 && <div><dt>{q.offer.name}</dt><dd>−{money(q.discount)}</dd></div>}
                <div><dt>Taxes and service (12%)</dt><dd>{money(q.tax)}</dd></div>
                <div className="total"><dt>Total</dt><dd>{money(q.total)}</dd></div>
              </dl>
            ) : <p>Choose your dates to see the price.</p>}
            {datesOk && q.offer && q.discount === 0 && <p className="note">{q.offer.name} applies to stays of {q.offer.minNights} nights or more.</p>}
            {errors.form && <p className="error" role="alert">{errors.form}</p>}
            <Button type="submit" disabled={busy}>{busy ? 'Confirming…' : 'Confirm Booking'}</Button>
            <p className="note">Demo booking. No payment is taken and no real room is reserved.</p>
          </aside>
        </form>
      </section>
    </>
  );
}
