import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { ROOMS } from '../../data/rooms';
import { money, todayISO } from '../../services/dates';
import { BookingTable } from './shared';

// Illustrative history for the months before this demo's bookings.
const HISTORY = [182, 196, 224, 268, 331, 402, 448, 431, 356, 274, 208, 263];

export default function Overview() {
  const { bookings, rooms } = useOutletContext();
  const [months, setMonths] = useState(6);
  const live = bookings.filter((b) => b.status !== 'Cancelled');
  const today = todayISO();
  const inventory = ROOMS.reduce((n, r) => n + r.inventory, 0);
  const occupied = live.filter((b) => b.status === 'Checked in' && b.checkIn <= today && b.checkOut > today).length;
  const closed = ROOMS.filter((r) => !rooms[r.slug].open).reduce((n, r) => n + r.inventory, 0);
  const revenue = live.reduce((n, b) => n + b.total, 0);
  const now = new Date();
  const series = Array.from({ length: months }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (months - 1 - i), 1);
    return { month: d.toLocaleDateString('en-GB', { month: 'short' }), revenue: HISTORY[d.getMonth()] * 1000 };
  });
  const byRoom = ROOMS.map((r) => ({ name: r.name, bookings: live.filter((b) => b.room === r.slug).length }));
  const stats = [
    ['Total bookings', bookings.length, 'All records'],
    ['Available rooms', Math.max(0, inventory - occupied - closed), `of ${inventory} today`],
    ['Occupied rooms', occupied, 'Guests in house'],
    ['Booked value', money(revenue), 'Excludes cancelled'],
  ];
  return (
    <>
      <h1>Overview</h1>
      <div className="stats">{stats.map(([l, v, s]) => <div key={l} className="card"><p>{l}</p><strong>{v}</strong><small>{s}</small></div>)}</div>
      <div className="charts">
        <section className="card">
          <header>
            <h2>Revenue overview <small>(illustrative)</small></h2>
            <div className="chips">{[6, 12].map((m) => <button type="button" key={m} aria-pressed={months === m} onClick={() => setMonths(m)}>{m} months</button>)}</div>
          </header>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={series} margin={{ left: 4, right: 8, top: 8 }}>
              <CartesianGrid stroke="#e7e1d6" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis tickFormatter={(v) => `$${v / 1000}k`} tickLine={false} axisLine={false} fontSize={12} width={48} />
              <Tooltip formatter={(v) => [money(v), 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#8a6a3a" strokeWidth={2} fill="#b69a70" fillOpacity={0.2} />
            </AreaChart>
          </ResponsiveContainer>
        </section>
        <section className="card">
          <header><h2>Bookings by room</h2></header>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={byRoom} layout="vertical" margin={{ left: 0, right: 8 }}>
              <CartesianGrid stroke="#e7e1d6" horizontal={false} />
              <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
              <YAxis type="category" dataKey="name" width={130} tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip formatter={(v) => [v, 'Bookings']} cursor={{ fill: '#f1ece2' }} />
              <Bar dataKey="bookings" fill="#8a6a3a" radius={[0, 4, 4, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </section>
      </div>
      <section className="card">
        <header><h2>Recent bookings</h2><Link className="text-link" to="/admin/bookings">Manage all</Link></header>
        <BookingTable rows={bookings.slice(0, 6)} />
      </section>
    </>
  );
}
