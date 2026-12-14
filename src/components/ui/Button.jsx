import { useRef } from 'react';
import { Link } from 'react-router-dom';

/** Button or link with a gentle magnetic pull toward the cursor (fine pointers only). */
export default function Button({ to, variant = 'gold', className = '', children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  };
  const leave = () => { ref.current.style.transform = ''; };
  const props = { ref, className: `btn btn-${variant} ${className}`, onPointerMove: move, onPointerLeave: leave, ...rest };
  return to ? <Link to={to} {...props}><span>{children}</span></Link> : <button type="button" {...props}><span>{children}</span></button>;
}
