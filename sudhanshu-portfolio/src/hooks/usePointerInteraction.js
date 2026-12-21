import { useEffect } from 'react';

const properties = ['--tilt-x', '--tilt-y', '--surface-x', '--surface-y', '--magnetic-x', '--magnetic-y'];

// Update CSS variables on the active element without rerendering the page.
export default function usePointerInteraction(ref, enabled, mode = 'surface') {
  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let bounds;
    let frame = 0;
    let active = false;
    let x = 0;
    let y = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      bounds = undefined;
      if (!active) return;
      active = false;
      element.removeAttribute('data-pointer-active');
      properties.forEach((property) => element.style.removeProperty(property));
    };
    const move = (event) => {
      if (event.pointerType !== 'mouse' || !finePointer.matches) return;
      bounds ||= element.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        active = true;
        element.dataset.pointerActive = 'true';
        if (mode === 'magnetic') {
          element.style.setProperty('--magnetic-x', `${(x - .5) * 10}px`);
          element.style.setProperty('--magnetic-y', `${(y - .5) * 8}px`);
        } else {
          element.style.setProperty('--tilt-x', `${(.5 - y) * 5}deg`);
          element.style.setProperty('--tilt-y', `${(x - .5) * 6}deg`);
          element.style.setProperty('--surface-x', `${x * 100}%`);
          element.style.setProperty('--surface-y', `${y * 100}%`);
        }
      });
    };

    element.addEventListener('pointermove', move, { passive: true });
    element.addEventListener('pointerleave', reset);
    element.addEventListener('pointercancel', reset);
    window.addEventListener('scroll', reset, { passive: true });
    window.addEventListener('resize', reset);
    window.addEventListener('blur', reset);
    finePointer.addEventListener('change', reset);
    return () => {
      reset();
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', reset);
      element.removeEventListener('pointercancel', reset);
      window.removeEventListener('scroll', reset);
      window.removeEventListener('resize', reset);
      window.removeEventListener('blur', reset);
      finePointer.removeEventListener('change', reset);
    };
  }, [ref, enabled, mode]);
}
