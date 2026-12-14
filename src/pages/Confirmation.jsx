import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { getBooking } from '../services/api';
import { getRoom } from '../data/rooms';
import { fmtDate, money } from '../services/dates';
import Button from '../components/ui/Button';
import { useTitle } from '../hooks';

export default function Confirmation() {
  useTitle('Booking confirmation');
  const { ref } = useParams();
  const b = getBooking(ref);
  if (!b) return <div className="confirm wrap narrow"><h1>Booking not found</h1><p>We could not find booking {ref} in this browser.</p><Button to="/booking" variant="dark">Make a booking</Button></div>;
  return (
    <div className="confirm wrap narrow">
      <motion.div className="seal" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}><Check size={34} /></motion.div>
      <h1>Your request is in</h1>
      <p>Thank you, {b.name}. Your reference is <strong>{b.ref}</strong>.</p>
      <dl>
        <div><dt>Room</dt><dd>{getRoom(b.room)?.name}</dd></div>
        <div><dt>Check-in</dt><dd>{fmtDate(b.checkIn)}, from 3:00 pm</dd></div>
        <div><dt>Check-out</dt><dd>{fmtDate(b.checkOut)}, by 12:00 noon</dd></div>
        <div><dt>Guests</dt><dd>{b.adults} adults, {b.children} children</dd></div>
        <div><dt>Total</dt><dd>{money(b.total)}</dd></div>
        <div><dt>Status</dt><dd>{b.status}</dd></div>
        {b.requests && <div><dt>Requests</dt><dd>{b.requests}</dd></div>}
      </dl>
      <p className="note">This is a demonstration. No payment was taken, no email was sent and no real room is reserved.</p>
      <div className="actions">
        <Button to="/" variant="dark">Return home</Button>
        <Button variant="line" onClick={() => window.print()}>Print confirmation</Button>
      </div>
    </div>
  );
}
