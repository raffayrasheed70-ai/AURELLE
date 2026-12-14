import { useState } from 'react';
import { Suite3D } from '../three/Lazy3D';
import Button from '../ui/Button';
import { Reveal, SplitText } from '../ui/Motion';

const VIEW_NAMES = ['Overview', 'Bed', 'Window', 'Lounge'];
const MOOD_NAMES = ['Day', 'Sunset', 'Night'];

export default function SuiteExperience() {
  const [view, setView] = useState('Overview');
  const [mood, setMood] = useState('Sunset');
  const group = (label, names, value, set) => (
    <div className="chips" role="group" aria-label={label}>
      {names.map((n) => <button type="button" key={n} aria-pressed={value === n} onClick={() => set(n)}>{n}</button>)}
    </div>
  );
  return (
    <section className="section dark suite" id="suite-3d">
      <div className="wrap suite-head">
        <SplitText text="Step inside the suite" />
        <Reveal><p>Drag to turn the room. Move between vantage points and watch the light change from morning to night. An artistic impression of our Executive Suite.</p></Reveal>
      </div>
      <div className="wrap">
        <div className="suite-stage"><Suite3D view={view} mood={mood} /></div>
        <div className="suite-bar">
          {group('Vantage point', VIEW_NAMES, view, setView)}
          {group('Time of day', MOOD_NAMES, mood, setMood)}
          <Button to="/rooms/executive-suite">View this suite</Button>
        </div>
      </div>
    </section>
  );
}
