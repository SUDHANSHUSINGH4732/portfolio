import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import usePointerInteraction from '../../hooks/usePointerInteraction';

const MotionContext = createContext({ enabled: false });
export const useMotion = () => useContext(MotionContext);

export function MotionProvider({ children }) {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem('portfolio-motion') === 'paused'; }
    catch { return false; }
  });
  const enabled = !reduced && !paused;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = enabled ? 'enabled' : 'paused';
    return () => { delete root.dataset.motion; };
  }, [enabled]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReduced(event.matches);
    preference.addEventListener('change', onChange);
    return () => preference.removeEventListener('change', onChange);
  }, []);

  const toggleMotion = () => {
    const next = !paused;
    setPaused(next);
    try { localStorage.setItem('portfolio-motion', next ? 'paused' : 'enabled'); }
    catch { /* The control still works when storage is unavailable. */ }
  };

  return (
    <MotionContext.Provider value={{ enabled }}>
      <div className={`portfolio-shell ${enabled ? 'motion-enabled' : 'motion-paused'}`}>
        {children}
        {!reduced && <button type="button" className="motion-toggle" role="switch" aria-checked={enabled}
          aria-label="Animations" title={enabled ? 'Pause animations' : 'Enable animations'} onClick={toggleMotion}>
          {enabled ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
          <span>Motion {enabled ? 'on' : 'off'}</span>
        </button>}
      </div>
    </MotionContext.Provider>
  );
}

export function Reveal({ as: Element = 'div', children, className = '', delay = 0, interactive = false, ...props }) {
  const element = useRef(null);
  const { enabled } = useMotion();
  const [visible, setVisible] = useState(false);
  usePointerInteraction(element, enabled && interactive && visible);

  useEffect(() => {
    if (!enabled || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    if (visible) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [enabled, visible]);

  return <Element ref={element} className={className} data-reveal data-visible={visible} data-interactive={interactive || undefined}
    style={{ '--reveal-delay': `${delay}ms` }} {...props}>{children}</Element>;
}

export function AnimatedMetric({ number, prefix = '', suffix = '' }) {
  const { enabled } = useMotion();
  const element = useRef(null);
  const completed = useRef(false);
  const [count, setCount] = useState(number);
  const formatted = (value) => `${prefix}${value.toLocaleString('en-US')}${suffix}`;

  useEffect(() => {
    if (!enabled || completed.current || !('IntersectionObserver' in window)) {
      setCount(number);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      completed.current = true;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / 1100, 1);
        setCount(Math.round(number * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.8 });
    observer.observe(element.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [enabled, number]);

  return <strong ref={element}><span aria-hidden="true">{formatted(count)}</span><span className="sr-only">{formatted(number)}</span></strong>;
}
