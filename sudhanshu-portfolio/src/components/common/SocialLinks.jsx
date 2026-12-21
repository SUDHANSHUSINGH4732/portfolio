import React from 'react';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../../data/profile';

export default function SocialLinks({ includeEmail = false }) {
  return (
    <div className="social-links">
      {includeEmail && <a href={`mailto:${profile.email}`}><FiMail aria-hidden="true" /> Email me</a>}
      <a href={profile.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
    </div>
  );
}
