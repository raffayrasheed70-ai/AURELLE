import { useCallback, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, CalendarCheck, BedDouble, Users, ArrowLeft, RotateCcw } from 'lucide-react';
import { listBookings, roomState, resetDemo } from '../../services/api';
import { useTitle } from '../../hooks';
import '../../styles/admin.css';

const NAV = [['/admin', 'Overview', LayoutDashboard], ['/admin/bookings', 'Bookings', CalendarCheck], ['/admin/rooms', 'Rooms', BedDouble], ['/admin/guests', 'Guests', Users]];

export default function AdminLayout() {
  useTitle('Dashboard');
  const { pathname } = useLocation();
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion((v) => v + 1), []);
  const context = { bookings: listBookings(), rooms: roomState(), refresh };
  return (
    <div className="admin">
      <aside>
        <Link to="/" className="logo">AURELLE</Link>
        <nav aria-label="Dashboard">
          {NAV.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === '/admin'}><Icon size={18} aria-hidden="true" /><span>{label}</span></NavLink>)}
        </nav>
        <div className="admin-foot">
          <button type="button" onClick={() => { if (window.confirm('Reset all demo bookings and room settings?')) { resetDemo(); refresh(); } }}><RotateCcw size={16} /><span>Reset demo data</span></button>
          <Link to="/"><ArrowLeft size={16} /><span>Back to website</span></Link>
        </div>
      </aside>
      <main id="main">
        <p className="demo-banner">Demonstration dashboard with sample data stored in this browser. No real reservations or payments are processed, and there is no login.</p>
        <Outlet key={pathname} context={context} />
      </main>
    </div>
  );
}
