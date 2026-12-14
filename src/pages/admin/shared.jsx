import { fmtDate, money } from '../../services/dates';
import { getRoom } from '../../data/rooms';

export const STATUSES = ['Pending', 'Confirmed', 'Checked in', 'Checked out', 'Cancelled'];
export const Badge = ({ status }) => <span className={`badge ${status.toLowerCase().replace(' ', '-')}`}>{status}</span>;

export function BookingTable({ rows, actions }) {
  if (!rows.length) return <p className="empty">No bookings match. Change the search or status filter.</p>;
  return (
    <div className="table-wrap" data-lenis-prevent>
      <table>
        <thead><tr><th>Reference</th><th>Guest</th><th>Room</th><th>Stay</th><th>Total</th><th>Status</th>{actions && <th>Actions</th>}</tr></thead>
        <tbody>
          {rows.map((b) => (
            <tr key={b.ref}>
              <td>{b.ref}</td><td>{b.name}</td><td>{getRoom(b.room)?.name}</td>
              <td>{fmtDate(b.checkIn)} to {fmtDate(b.checkOut)}</td><td>{money(b.total)}</td>
              <td><Badge status={b.status} /></td>{actions && <td>{actions(b)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
