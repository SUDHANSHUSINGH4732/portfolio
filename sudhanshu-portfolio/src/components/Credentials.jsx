import React from 'react';
import { FiAward, FiBookOpen } from 'react-icons/fi';
import { Reveal } from './common/MotionEffects';

const certifications = [
  ['REST APIs with Flask and Python', 'Udemy'],
  ['Docker Essentials and CI/CD with Bitbucket Pipelines', 'Udemy'],
  ['Secure Web Application Development', 'Coursera'],
  ['Flask and Django Web Development', 'Udemy'],
];

export default function Credentials() {
  return (
    <section className="section credentials-section" aria-labelledby="credentials-title">
      <Reveal className="section-shell credentials-layout">
        <div>
          <p className="eyebrow">05 / EDUCATION & TRAINING</p>
          <h2 id="credentials-title">Education &<br />certifications.</h2>
          <div className="education-card"><FiBookOpen aria-hidden="true" /><div><span className="small-label">EDUCATION · 2024</span><h3>Bachelor of Computer Science</h3><p>IEC College of Engineering and Technology</p></div></div>
        </div>
        <div className="certifications"><p className="small-label">CERTIFICATIONS</p><ul>{certifications.map(([name, provider]) => <li key={name}><FiAward aria-hidden="true" /><div><h3>{name}</h3><span>{provider}</span></div></li>)}</ul></div>
      </Reveal>
    </section>
  );
}
