import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { ROOMS } from '../../data/rooms';
import { EXPERIENCES, CONTACT } from '../../data/content';
import Newsletter from '../ui/Newsletter';

// lucide-react no longer ships brand marks, so these are simple inline glyphs.
// Point the hrefs at the hotel's own profiles before launch.
const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/', <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>],
  ['Facebook', 'https://www.facebook.com/', <path d="M14 8h3V3h-3a4 4 0 0 0-4 4v3H7v5h3v6h4v-6h3l1-5h-4V8z" />],
  ['YouTube', 'https://www.youtube.com/', <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div>
          <Link to="/" className="logo">AURELLE</Link>
          <p>A coastal hotel and resort where hospitality is quiet, personal and unhurried.</p>
          <div className="social">
            {SOCIAL.map(([name, href, icon]) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">{icon}</svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Quick links</h4>
          <Link to="/about">About us</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link><Link to="/booking">Book a stay</Link><Link to="/admin">Staff dashboard (demo)</Link>
        </div>
        <div>
          <h4>Rooms</h4>
          {ROOMS.slice(0, 4).map((r) => <Link key={r.slug} to={`/rooms/${r.slug}`}>{r.name}</Link>)}
        </div>
        <div>
          <h4>Experiences</h4>
          {EXPERIENCES.map((e) => <Link key={e.id} to={`/experiences#${e.id}`}>{e.name}</Link>)}
        </div>
        <div>
          <h4>Contact</h4>
          <p><MapPin size={15} /> {CONTACT.address}</p>
          <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}><Phone size={15} /> {CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}><Mail size={15} /> {CONTACT.email}</a>
        </div>
      </div>
      <div className="wrap footer-news">
        <h3>Letters from the coast</h3>
        <Newsletter compact />
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} AURELLE Luxury Hotel &amp; Resort</p>
        <p>Concept website. No real reservations or payments are processed.</p>
      </div>
    </footer>
  );
}
