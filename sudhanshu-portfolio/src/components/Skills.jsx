import React from 'react';
import { FiCode, FiCpu, FiDatabase, FiCloud, FiTerminal, FiShield } from 'react-icons/fi';
import { skills } from '../data/skills';
import { Reveal } from './common/MotionEffects';

const icons = [FiCode, FiCpu, FiDatabase, FiCloud, FiTerminal, FiShield];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="section-shell">
        <Reveal className="section-heading">
          <div><p className="eyebrow">03 / SKILLS</p><h2 id="skills-title">Technical skills.</h2></div>
          <p>My core stack for Python backend development, document AI, and production operations, reflected in the projects above.</p>
        </Reveal>
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = icons[index % icons.length];
            return <Reveal as="article" className="skill-card" key={group.category} delay={(index % 3) * 70} interactive>
              <div className="skill-card-top"><Icon aria-hidden="true" /><span>0{index + 1}</span></div>
              <h3>{group.category}</h3>
              <p>{group.description}</p>
              <ul className="skill-tags">{group.skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}</ul>
            </Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}
