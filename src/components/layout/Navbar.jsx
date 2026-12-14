import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';
import { lockScroll } from './SmoothScroll';

export const LINKS = [['/', 'Home'], ['/rooms', 'Rooms & Suites'], ['/experiences', 'Experiences'], ['/about', 'About'], ['/gallery', 'Gallery'], ['/contact', 'Contact']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    lockScroll(true);
    const key = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', key);
    return () => { lockScroll(false); window.removeEventListener('keydown', key); };
  }, [open]);
  const overlayOnly = ['/booking/confirmation'].some((p) => pathname.startsWith(p));
  return (
    <>
      <nav className={`nav ${solid || open || overlayOnly ? 'solid' : ''}`} aria-label="Main">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>AURELLE</Link>
        <ul className="nav-links">
          {LINKS.slice(1).map(([to, label]) => <li key={to}><NavLink to={to}>{label}</NavLink></li>)}
        </ul>
        <Button to="/booking" variant="outline" className="nav-book">Book now</Button>
        <button type="button" className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mobile-menu" data-lenis-prevent
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            {LINKS.map(([to, label], i) => (
              <motion.div key={to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06 }}>
                <NavLink to={to} onClick={() => setOpen(false)}>{label}</NavLink>
              </motion.div>
            ))}
            <Button to="/booking" onClick={() => setOpen(false)}>Book your stay</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
