import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ROOMS } from '../../data/rooms';
import { updateRoom } from '../../services/api';
import Photo from '../../components/ui/Photo';

function RoomRow({ room, state, refresh }) {
  const [price, setPrice] = useState(state.price);
  const [note, setNote] = useState('');
  useEffect(() => setPrice(state.price), [state.price]);
  const save = (e) => {
    e.preventDefault();
    if (!(Number(price) >= 50 && Number(price) <= 20000)) return setNote('Enter a rate from 50 to 20,000.');
    updateRoom(room.slug, { price: Number(price) });
    setNote('Rate saved');
    refresh();
  };
  return (
    <article className="card room-row">
      <Photo img={room.images[0]} sizes="200px" width={600} />
      <div>
        <h2>{room.name}</h2>
        <p>{room.category}, {room.size} m², up to {room.guests} guests, {room.inventory} units</p>
        <form onSubmit={save} noValidate>
          <label>Nightly rate (USD)<input type="number" value={price} onChange={(e) => { setPrice(e.target.value); setNote(''); }} /></label>
          <button type="submit" className="small-btn">Save rate</button>
          <span role="status">{note}</span>
        </form>
        <label className="switch"><input type="checkbox" checked={state.open} onChange={(e) => { updateRoom(room.slug, { open: e.target.checked }); refresh(); }} /> Open for booking</label>
      </div>
    </article>
  );
}

export default function RoomsAdmin() {
  const { rooms, refresh } = useOutletContext();
  return (
    <>
      <h1>Room management</h1>
      <p>Rates and availability changes apply to the public website in this browser.</p>
      {ROOMS.map((r) => <RoomRow key={r.slug} room={r} state={rooms[r.slug]} refresh={refresh} />)}
    </>
  );
}
