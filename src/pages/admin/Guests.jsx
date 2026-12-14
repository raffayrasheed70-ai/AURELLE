import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { fmtDate, money } from '../../services/dates';
import Modal from '../../components/ui/Modal';
import { BookingTable } from './shared';

export default function Guests() {
  const { bookings } = useOutletContext();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(null);
  const map = new Map();
  bookings.forEach((b) => {
    const g = map.get(b.email) || { email: b.email, name: b.name, phone: b.phone, stays: [], value: 0, last: '' };
    g.stays.push(b);
    if (b.status !== 'Cancelled') g.value += b.total;
    if (b.checkIn > g.last) g.last = b.checkIn;
    map.set(b.email, g);
  });
  const guests = [...map.values()].filter((g) => `${g.name} ${g.email}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <h1>Guest management</h1>
      <section className="card">
        <div className="toolbar"><input type="search" placeholder="Search guests" aria-label="Search guests" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        {guests.length === 0 ? <p className="empty">No guests match your search.</p> : (
          <div className="table-wrap" data-lenis-prevent>
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Bookings</th><th>Latest check-in</th><th>Value</th><th>History</th></tr></thead>
              <tbody>{guests.map((g) => (
                <tr key={g.email}>
                  <td>{g.name}</td><td>{g.email}</td><td>{g.phone}</td><td>{g.stays.length}</td><td>{fmtDate(g.last)}</td><td>{money(g.value)}</td>
                  <td><button type="button" className="small-btn" onClick={() => setOpen(g)}>View</button></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </section>
      {open && <Modal label={`Bookings for ${open.name}`} className="guest-modal" onClose={() => setOpen(null)}><h2>{open.name}</h2><BookingTable rows={open.stays} /></Modal>}
    </>
  );
}
