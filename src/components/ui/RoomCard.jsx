import { Link } from 'react-router-dom';
import { Users, Maximize } from 'lucide-react';
import { money } from '../../services/dates';
import { rateFor } from '../../services/api';
import { Tilt } from './Motion';
import Photo from './Photo';

export default function RoomCard({ room, query = '' }) {
  const to = `/rooms/${room.slug}${query}`;
  return (
    <Tilt className="room-card">
      <Link to={to} className="room-card-image" tabIndex={-1} aria-hidden="true">
        <Photo img={room.images[0]} sizes="(max-width: 760px) 100vw, 45vw" />
      </Link>
      <div className="room-card-body">
        <div className="room-card-head">
          <h3><Link to={to}>{room.name}</Link></h3>
          <p className="price">{money(rateFor(room.slug))}<small> per night</small></p>
        </div>
        <p>{room.short}</p>
        <div className="room-meta">
          <span><Users size={16} aria-hidden="true" /> Up to {room.guests} guests</span>
          <span><Maximize size={16} aria-hidden="true" /> {room.size} m²</span>
          <Link to={to} className="text-link">View details<span className="sr-only"> of {room.name}</span></Link>
        </div>
      </div>
    </Tilt>
  );
}
