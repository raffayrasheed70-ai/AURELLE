import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionPref } from '../../hooks';
import Photo from './Photo';

gsap.registerPlugin(ScrollTrigger);
const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </M>
  );
}

/** Staggered word-by-word headline reveal. */
export function SplitText({ text, as = 'h2', className = '', delay = 0 }) {
  const M = motion[as];
  return (
    <M className={className} initial="hide" whileInView="show" viewport={{ once: true }}
      transition={{ staggerChildren: 0.09, delayChildren: delay }} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="word" key={i} aria-hidden="true">
          <motion.span variants={{ hide: { y: '110%' }, show: { y: 0, transition: { duration: 1, ease } } }}>{w}</motion.span>{' '}
        </span>
      ))}
    </M>
  );
}

/** Curtain reveal with optional GSAP scroll parallax on the photo inside. */
export function ImageReveal({ img, className = '', parallax = true, sizes }) {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  useEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, { clipPath: 'inset(100% 0 0 0)' }, {
        clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power4.out',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      });
      if (parallax) {
        gsap.fromTo(ref.current.querySelector('.parallax'), { yPercent: -7 }, {
          yPercent: 7, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, [reduced, parallax]);
  return (
    <div ref={ref} className={`image-reveal ${className}`}>
      <div className={parallax ? 'parallax' : 'still'}><Photo img={img} sizes={sizes} /></div>
    </div>
  );
}

/** Pointer-driven 3D tilt. */
export function Tilt({ children, className = '', max = 6 }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg)`;
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={() => { ref.current.style.transform = ''; }}>
      {children}
    </div>
  );
}
