import React from 'react';
import { FiArrowUpRight, FiCheck, FiPlus } from 'react-icons/fi';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { Reveal } from './common/MotionEffects';

export default function Experience() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="section-shell">
        <Reveal className="section-heading">
          <div><p className="eyebrow">02 / EXPERIENCE</p><h2 id="experience-title">Professional<br />experience.</h2></div>
          <p>Building Python services for fintech, with work spanning API development, model integration, application security, and deployment.</p>
        </Reveal>
        {experience.map((job) => (
          <Reveal as="article" className="experience-layout" key={`${job.company}-${job.title}`}>
            <div className="experience-profile">
              <div className="company-monogram" aria-hidden="true">m<span>.</span></div>
              <p className="experience-date"><span className="status-dot" /> {job.date}</p>
              <h3>{job.title}</h3>
              <p className="company-name">{job.company}</p>
              <p className="experience-summary">{job.summary || 'Developing production fintech services across identity verification, digital signing, and investment workflows.'}</p>
              <a className="text-link" href={profile.resume} download="Sudhanshu_Singh_Resume.pdf">Download full résumé <FiArrowUpRight aria-hidden="true" /></a>
            </div>
            <div className="experience-contributions">
              <p className="small-label">SELECTED CONTRIBUTIONS</p>
              <ul className="achievement-list">
                {job.responsibilities.slice(0, 4).map((item) => <li key={item}><FiCheck aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
              {job.responsibilities.length > 4 && <details className="more-experience">
                <summary>More engineering contributions <FiPlus aria-hidden="true" /></summary>
                <ul className="achievement-list">{job.responsibilities.slice(4).map((item) => <li key={item}><FiCheck aria-hidden="true" /><span>{item}</span></li>)}</ul>
              </details>}
              <div className="experience-focus"><span>BACKEND ENGINEERING</span><span>DOCUMENT AI</span><span>PRODUCTION OPERATIONS</span></div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
