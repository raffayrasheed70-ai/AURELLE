import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Loader from './components/layout/Loader';
import SmoothScroll, { scrollToTop } from './components/layout/SmoothScroll';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import RoomDetail from './pages/RoomDetail';
import Experiences from './pages/Experiences';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import NotFound from './pages/NotFound';

const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const Overview = lazy(() => import('./pages/admin/Overview'));
const Bookings = lazy(() => import('./pages/admin/Bookings'));
const RoomsAdmin = lazy(() => import('./pages/admin/RoomsAdmin'));
const Guests = lazy(() => import('./pages/admin/Guests'));

// `location` arrives as a prop so that a page fading out keeps showing its own route.
// Reading useLocation() here would swap the new route into the exiting page and stall the transition.
function Page({ location }) {
  useEffect(() => {
    // Runs once the incoming page is mounted: honour #anchors and re-measure triggers.
    const t = setTimeout(() => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(t);
  }, [location.hash]);
  return (
    <motion.main id="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:slug" element={<RoomDetail />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking/confirmation/:ref" element={<Confirmation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </motion.main>
  );
}

function Site() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
      <Loader />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <Page key={location.pathname} location={location} />
      </AnimatePresence>
      <Footer />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  useEffect(() => { if (isAdmin) scrollToTop(); }, [pathname, isAdmin]);
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {isAdmin ? (
        <Suspense fallback={<div className="route-loading">Loading dashboard…</div>}>
          <Routes>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Overview />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="rooms" element={<RoomsAdmin />} />
              <Route path="guests" element={<Guests />} />
              <Route path="*" element={<Overview />} />
            </Route>
          </Routes>
        </Suspense>
      ) : <Site />}
    </MotionConfig>
  );
}
