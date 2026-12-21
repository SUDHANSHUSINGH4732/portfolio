import React, { useState } from 'react';
import { FiArrowDown, FiArrowDownRight, FiArrowUpRight, FiCheck, FiCode, FiDatabase, FiFileText, FiLayers, FiServer } from 'react-icons/fi';
import { profile } from '../data/profile';
import { AnimatedMetric, Reveal } from './common/MotionEffects';
import { MagneticLink } from './common/InteractionEffects';
import SocialLinks from './common/SocialLinks';

const metrics = [
  { number: 2, suffix: '+', label: 'years building in fintech' },
  { number: 95, suffix: '%+', label: 'KYC field accuracy' },
  { number: 1000, suffix: '+', label: 'document signings / month' },
  { number: 40, prefix: '~', suffix: '%', label: 'less deployment time' },
];

const workflowSteps = {
  documents: { label: '01 / Document input', description: 'Identity and bank documents enter the workflow as scanned images or PDFs.' },
  processing: { label: '02 / Document intelligence', description: 'OCR and a fine-tuned T5 model turn document text into structured fields.' },
  async: { label: '03 / Background processing', description: 'Celery and Redis move longer-running tasks into asynchronous workers.' },
  database: { label: '03 / Structured data', description: 'PostgreSQL stores the structured records used throughout the KYC workflow.' },
  storage: { label: '03 / Document storage', description: 'AWS S3 provides secure storage for documents used by the platform.' },
};

const services = [
  { id: 'async', Icon: FiLayers, name: 'Celery + Redis', detail: 'Async processing' },
  { id: 'database', Icon: FiDatabase, name: 'PostgreSQL', detail: 'Structured data' },
  { id: 'storage', Icon: FiServer, name: 'AWS S3', detail: 'Document storage' },
];

function ArchitectureVisual() {
  const [selected, setSelected] = useState('processing');
  const stepProps = (id) => ({
    type: 'button',
    'aria-pressed': selected === id,
    'aria-controls': 'architecture-explanation',
    onClick: () => setSelected(id),
  });

  return (
    <div className="architecture-visual" role="group" aria-label="Explore the KYC architecture">
      <div className="architecture-topline"><span className="status-dot" aria-hidden="true" /> KYC workflow · simplified example <FiArrowUpRight aria-hidden="true" /></div>
      <div className="architecture-canvas">
        <div className="diagram-heading"><span>DOCUMENT INTELLIGENCE</span><span>SELECT A STEP ↓</span></div>
        <button className="document-node diagram-stage" {...stepProps('documents')}><FiFileText aria-hidden="true" /><span className="stage-copy"><strong>Unstructured documents</strong><span>Aadhaar · PAN · Bank details</span></span><span className="node-step" aria-hidden="true">01</span></button>
        <div className="diagram-connector" aria-hidden="true"><span>EXTRACT & PROCESS</span></div>
        <button className="service-node diagram-stage" {...stepProps('processing')}>
          <span className="service-icon"><FiCode aria-hidden="true" /></span>
          <span className="stage-copy"><span className="service-label">THE INTELLIGENCE LAYER</span><strong>Python microservices</strong><span className="service-stack">Flask / OCR / Fine-tuned T5</span></span>
          <span className="node-step" aria-hidden="true">02</span>
        </button>
        <div className="diagram-branches" aria-hidden="true"><span /><span /><span /></div>
        <div className="diagram-services">
          {services.map(({ id, Icon, name, detail }) => <button key={id} className="diagram-stage" {...stepProps(id)}><Icon aria-hidden="true" /><strong>{name}</strong><span>{detail}</span></button>)}
        </div>
        <div className="diagram-output"><span><FiCheck aria-hidden="true" /> Structured JSON output</span><span aria-hidden="true">03</span></div>
      </div>
      <div className="architecture-bottomline architecture-insight">
        <span>{workflowSteps[selected].label}</span>
        <p id="architecture-explanation" aria-live="polite" aria-atomic="true"><span className="stage-explanation" key={selected}>{workflowSteps[selected].description}</span></p>
      </div>
      <div className="architecture-note" aria-hidden="true"><span className="note-spark">✳</span> Less manual work.<br />More meaningful results.</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-title">
      <div className="section-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> BACKEND ENGINEERING · FINTECH · DOCUMENT AI</p>
            <h1 id="hero-title">Sudhanshu Singh.<br /><span>Python developer.</span></h1>
            <p className="hero-role">Backend APIs, microservices & document processing</p>
            <p className="hero-description">I’m a Python developer with 2+ years of fintech experience at Meon Technologies. I build Flask and Django services for identity verification, digital signing, and IPO bidding—from database design to deployment.</p>
            <div className="hero-actions">
              <MagneticLink className="button button-primary" href="#projects">View my projects <FiArrowUpRight aria-hidden="true" /></MagneticLink>
              <MagneticLink className="button button-secondary" href={profile.resume} download="Sudhanshu_Singh_Resume.pdf">Download résumé <FiArrowDown aria-hidden="true" /></MagneticLink>
            </div>
            <div className="hero-socials"><SocialLinks includeEmail /></div>
          </div>
          <ArchitectureVisual />
        </div>
        <div className="impact-strip" aria-label="Professional highlights">
          {metrics.map(({ label, ...metric }, index) => <Reveal className="impact-item" key={label} delay={index * 70}><AnimatedMetric {...metric} /><span>{label}</span></Reveal>)}
          <a className="discover-link" href="#projects" aria-label="Discover selected projects"><FiArrowDownRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
