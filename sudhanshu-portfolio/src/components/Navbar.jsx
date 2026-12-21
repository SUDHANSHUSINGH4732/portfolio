import React, { useEffect, useRef, useState } from 'react';
import { FiArrowDown, FiMenu, FiX } from 'react-icons/fi';
import { profile } from '../data/profile';

const links = [
  { label: 'Work', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Practice', id: 'practice' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const menuButton = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    let frame = 0;
    const sections = ['hero', ...links.map((link) => link.id)]
      .map((id) => document.getElementById(id)).filter(Boolean);
    const updateActive = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      header.current?.style.setProperty('--scroll-progress', distance > 0 ? Math.min(window.scrollY / distance, 1) : 0);
      // The footer may never reach the reading line on tall viewports.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
        setActive('contact');
        return;
      }
      const readingLine = window.innerHeight * 0.35;
      const current = sections.filter((section) => section.getBoundingClientRect().top <= readingLine).at(-1);
      setActive(current?.id || 'hero');
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOutside = (event) => {
      if (!header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = (event) => { if (event.matches) setOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [open]);

  const navigateToSection = (id) => {
    setOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    }
  };

  return (
    <header className="site-header" ref={header}>
      <span className="reading-progress" aria-hidden="true" />
      <div className="section-shell nav-shell">
        <a className="wordmark" href="#hero" onClick={() => setOpen(false)} aria-label="Sudhanshu Singh, home">
          <span className="monogram" aria-hidden="true">s<span>.</span></span>
          <span>Sudhanshu Singh<span className="wordmark-role">Python Developer</span></span>
        </a>
        <button ref={menuButton} className="menu-toggle icon-button" type="button" aria-controls="primary-navigation"
          aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav className={`main-nav${open ? ' is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          {links.map(({ label, id }) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''}
              aria-current={active === id ? 'location' : undefined} onClick={() => navigateToSection(id)}>
              {label}
            </a>
          ))}
          <a className="nav-resume" href={profile.resume} download="Sudhanshu_Singh_Resume.pdf" onClick={() => setOpen(false)}>
            Résumé <FiArrowDown aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
