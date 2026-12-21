import React, { useEffect, useRef } from 'react';
import { useMotion } from './MotionEffects';

// Fixed positions keep the background stable across React renders.
const particles = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 37 + 9) % 100}%`,
  top: `${(index * 23 + 7) % 100}%`,
  '--drift-duration': `${14 + (index % 6) * 3}s`,
  '--drift-delay': `${-index * 1.7}s`,
  '--particle-size': `${index % 4 === 0 ? 3 : 2}px`,
}));

export default function AmbientBackground() {
  const { enabled } = useMotion();
  const spotlight = useRef(null);
  const scene = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let x = 0;
    let y = 0;
    const move = (event) => {
      if (!finePointer.matches) return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        spotlight.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
        scene.current.style.setProperty('--scene-x', `${(x / window.innerWidth - .5) * 22}px`);
        scene.current.style.setProperty('--scene-y', `${(y / window.innerHeight - .5) * 18}px`);
        frame = 0;
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
      scene.current?.style.removeProperty('--scene-x');
      scene.current?.style.removeProperty('--scene-y');
    };
  }, [enabled]);

  return (
    <div className="ambient-background" ref={scene} aria-hidden="true">
      <div className="ambient-glow ambient-glow-lime" />
      <div className="ambient-glow ambient-glow-teal" />
      <div className="ambient-grid" />
      <div className="ambient-orbit ambient-orbit-one"><span /></div>
      <div className="ambient-orbit ambient-orbit-two"><span /></div>
      <div className="ambient-particles">{particles.map((style, index) => <span key={index} style={style} />)}</div>
      <div className="pointer-glow" ref={spotlight} />
    </div>
  );
}
