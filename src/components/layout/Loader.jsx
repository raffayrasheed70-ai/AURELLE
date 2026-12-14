import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Loader() {
  const [show, setShow] = useState(() => { try { return !sessionStorage.getItem('aurelle.seen'); } catch { return true; } });
  useEffect(() => {
    if (!show) return undefined;
    const t = setTimeout(() => { setShow(false); try { sessionStorage.setItem('aurelle.seen', '1'); } catch { /* ignore */ } }, 1500);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.7 }} role="status" aria-label="Loading AURELLE">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <motion.circle cx="50" cy="50" r="44" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.3, ease: 'easeInOut' }} />
          </svg>
          <p>AURELLE</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
