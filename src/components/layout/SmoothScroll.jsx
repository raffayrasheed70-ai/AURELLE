import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionPref } from '../../hooks';

gsap.registerPlugin(ScrollTrigger);
let lenis = null;
let locks = 0;

export function lockScroll(on) {
  locks = Math.max(0, locks + (on ? 1 : -1));
  document.documentElement.classList.toggle('locked', locks > 0);
  if (locks > 0) lenis?.stop(); else lenis?.start();
}
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

export default function SmoothScroll() {
  const reduced = useReducedMotionPref();
  useEffect(() => {
    if (reduced) return undefined;
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (locks > 0) lenis.stop();
    return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
  }, [reduced]);
  return null;
}
