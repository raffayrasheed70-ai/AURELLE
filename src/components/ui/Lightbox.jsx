import { useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Modal from './Modal';
import Photo from './Photo';

export default function Lightbox({ images, index, setIndex }) {
  const step = useCallback((d) => setIndex((i) => (i + d + images.length) % images.length), [images.length, setIndex]);
  useEffect(() => {
    const key = (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [step]);
  const img = images[index];
  return (
    <Modal label="Image preview" className="lightbox" onClose={() => setIndex(null)}>
      <Photo key={img.id} img={img} sizes="90vw" width={2200} priority />
      <div className="lightbox-bar">
        <button type="button" onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft /></button>
        <p>{img.alt} <small>{index + 1} of {images.length}</small></p>
        <button type="button" onClick={() => step(1)} aria-label="Next image"><ChevronRight /></button>
      </div>
    </Modal>
  );
}
