import { Component, Suspense, lazy, useRef } from 'react';
import { hasWebGL, useInView, useReducedMotionPref } from '../../hooks';

const HeroRing = lazy(() => import('./HeroRing'));
const SuiteScene = lazy(() => import('./SuiteScene'));

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Gate({ Scene, fallback, className, ...props }) {
  const ref = useRef(null);
  const { seen, visible } = useInView(ref);
  const still = useReducedMotionPref();
  return (
    <div ref={ref} className={className}>
      {!hasWebGL() ? fallback : seen && (
        <Boundary fallback={fallback}>
          <Suspense fallback={<div className="scene-loading">Preparing the view…</div>}>
            <Scene {...props} still={still} active={visible} />
          </Suspense>
        </Boundary>
      )}
    </div>
  );
}

export const HeroSculpture = () => (
  <div className="hero-3d" aria-hidden="true">
    <Gate Scene={HeroRing} className="fill" fallback={<div className="ring-fallback"><i /><i /></div>} />
  </div>
);
export const Suite3D = ({ view, mood }) => (
  <Gate Scene={SuiteScene} view={view} mood={mood} className="fill"
    fallback={<div className="scene-loading">3D preview needs WebGL, which this device does not support. Browse the suite photographs in Rooms &amp; Suites.</div>} />
);
