import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { updateBooking, deleteBooking } from '../../services/api';
import { BookingTable, STATUSES } from './shared';

export default function Bookings() {
  const { bookings, refresh } = useOutletContext();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const rows = bookings.filter((b) => (status === 'All' || b.status === status) && `${b.ref} ${b.name} ${b.email}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <h1>Booking management</h1>
      <section className="card">
        <div className="toolbar">
          <input type="search" placeholder="Search guest, email or reference" aria-label="Search bookings" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="All">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <BookingTable rows={rows} actions={(b) => (
          <div className="row-actions">
            <select aria-label={`Status of ${b.ref}`} value={b.status} onChange={(e) => { updateBooking(b.ref, { status: e.target.value }); refresh(); }}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
            <button type="button" aria-label={`Delete ${b.ref}`} onClick={() => { if (window.confirm(`Delete booking ${b.ref}?`)) { deleteBooking(b.ref); refresh(); } }}><Trash2 size={16} /></button>
          </div>
        )} />
      </section>
    </>
  );
}
