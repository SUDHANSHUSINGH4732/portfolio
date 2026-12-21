import React, { useEffect, useRef } from 'react';
import { useMotion } from './MotionEffects';
import usePointerInteraction from '../../hooks/usePointerInteraction';

export function MagneticLink({ children, className = '', ...props }) {
  const element = useRef(null);
  const { enabled } = useMotion();
  usePointerInteraction(element, enabled, 'magnetic');
  return <a ref={element} className={`magnetic-link ${className}`} {...props}>{children}</a>;
}

export default function InteractionEffects() {
  const { enabled } = useMotion();

  useEffect(() => {
    if (!enabled) return;
    const ripples = new Map();
    const release = (ripple) => {
      clearTimeout(ripples.get(ripple));
      ripple.remove();
      ripples.delete(ripple);
    };
    const showRipple = (event) => {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest('.button, .filter-button, .diagram-stage, .project-actions .text-link');
      if (!control || control.matches(':disabled, [aria-disabled="true"]')) return;
      const bounds = control.getBoundingClientRect();
      const diameter = Math.hypot(bounds.width, bounds.height) * 2;
      const x = event.detail === 0 ? bounds.width / 2 : event.clientX - bounds.left;
      const y = event.detail === 0 ? bounds.height / 2 : event.clientY - bounds.top;
      const ripple = document.createElement('span');
      ripple.className = 'interaction-ripple';
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.width = ripple.style.height = `${diameter}px`;
      ripple.style.left = `${x - diameter / 2}px`;
      ripple.style.top = `${y - diameter / 2}px`;
      // Bound retained effects even if someone clicks very rapidly.
      if (ripples.size >= 8) release(ripples.keys().next().value);
      control.append(ripple);
      ripples.set(ripple, setTimeout(() => release(ripple), 650));
    };
    document.addEventListener('click', showRipple);
    return () => {
      document.removeEventListener('click', showRipple);
      [...ripples.keys()].forEach(release);
    };
  }, [enabled]);

  return null;
}
