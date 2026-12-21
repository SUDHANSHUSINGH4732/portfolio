import React from 'react';
import { FiArrowUp, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import SocialLinks from './common/SocialLinks';
import { profile } from '../data/profile';
import { Reveal } from './common/MotionEffects';
import { MagneticLink } from './common/InteractionEffects';

export default function Footer() {
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <div className="section-shell">
        <div className="contact-topline"><p className="eyebrow">06 / CONTACT</p><span>Python · APIs · Document AI</span></div>
        <Reveal className="contact-main"><h2 id="contact-title">Let’s talk<br />backend<span>.</span></h2><MagneticLink className="contact-arrow" href={`mailto:${profile.email}`} aria-label="Email Sudhanshu Singh"><FiArrowUpRight aria-hidden="true" /></MagneticLink></Reveal>
        <div className="contact-bottom"><div><p>Have a Python backend role or a project to discuss? Email me with the details.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <FiArrowUpRight aria-hidden="true" /></a></div><a className="button button-secondary" href={profile.resume} download="Sudhanshu_Singh_Resume.pdf">Download résumé <FiDownload aria-hidden="true" /></a></div>
        <div className="footer-bottom"><a className="footer-name" href="#hero">Sudhanshu Singh<span>© {new Date().getFullYear()}</span></a><SocialLinks /><a className="back-to-top" href="#hero">Back to top <FiArrowUp aria-hidden="true" /></a></div>
      </div>
    </footer>
  );
}
