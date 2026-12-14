import { useEffect, useState } from 'react';
import { url } from '../../data/images';

/** Responsive, lazy image with a designed fallback so a failed load never shows a broken icon. */
export default function Photo({ img, className = '', sizes = '(max-width: 760px) 100vw, 50vw', priority = false, width = 1200 }) {
  const [state, setState] = useState('loading');
  useEffect(() => setState('loading'), [img.id]);
  return (
    <span className={`photo ${state} ${className}`}>
      {state !== 'error' && (
        <img
          ref={(el) => { if (el?.complete && el.naturalWidth) setState('ready'); }}
          src={url(img.id, width)}
          srcSet={`${url(img.id, 600)} 600w, ${url(img.id, 1200)} 1200w, ${url(img.id, 2200)} 2200w`}
          sizes={sizes}
          alt={img.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
        />
      )}
      {state === 'error' && <span className="photo-fallback" role="img" aria-label={img.alt}><span>{img.alt}</span></span>}
    </span>
  );
}
