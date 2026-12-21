import React from 'react';
import { FiArrowRight, FiCheck, FiCode, FiDatabase, FiLayout, FiMonitor, FiServer } from 'react-icons/fi';
import { Reveal } from './common/MotionEffects';

const practices = [
  {
    title: 'React API integration',
    Icon: FiCode,
    description: 'Connecting web interfaces to Python APIs so users can submit information, retrieve records, and see the results.',
    points: [
      'Exchange JSON data between React and Flask.',
      'Connect forms to backend validation and storage.',
      'Display saved enquiries in an admin interface.',
    ],
    example: 'A React enquiry form and admin interface backed by Flask and a database.',
    skills: ['React', 'Flask', 'REST APIs', 'Database'],
  },
  {
    title: 'Responsive interfaces',
    Icon: FiMonitor,
    description: 'Adapting layouts and controls to different screen sizes, so the same content works on phones, tablets, and desktops.',
    points: [
      'Use flexible grids and readable content spacing.',
      'Adapt navigation and dialogs for smaller screens.',
      'Support keyboard access and reduced motion.',
    ],
    example: 'This portfolio’s mobile navigation, project cards, and animation controls.',
    skills: ['Responsive CSS', 'Accessibility', 'Interaction design'],
  },
  {
    title: 'UI testing & refinement',
    Icon: FiCheck,
    description: 'Checking real user journeys and refining the details that make an interface easier to understand and use.',
    points: [
      'Check navigation, links, and project dialogs.',
      'Review keyboard focus and touch interactions.',
      'Verify layouts at mobile and desktop widths.',
    ],
    example: 'Fixing dialog focus, mobile menu sizing, and touch interactions in this portfolio.',
    skills: ['Browser testing', 'UI review', 'Debugging'],
  },
];

const flow = [
  { title: 'React interface', Icon: FiLayout, description: 'Collects the enquiry and sends a request.' },
  { title: 'Flask API', Icon: FiServer, description: 'Validates the input and returns a JSON response.' },
  { title: 'Database', Icon: FiDatabase, description: 'Stores the enquiry for the admin interface.' },
];

export default function ProjectPractice() {
  return (
    <section id="practice" className="section practice-section" aria-labelledby="practice-title">
      <div className="section-shell">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">04 / ADDITIONAL PROJECT PRACTICE</p>
            <h2 id="practice-title">Applied development<br />skills.</h2>
          </div>
          <p>Alongside my Python backend work, I work on connecting web interfaces to APIs, adapting layouts to different devices, and improving usability.</p>
        </Reveal>

        <div className="practice-grid">
          {practices.map(({ title, Icon, description, points, example, skills }, index) => (
            <Reveal as="article" className="practice-card" key={title} delay={index * 70} interactive>
              <div className="practice-card-top"><span className="practice-icon"><Icon aria-hidden="true" /></span><span className="small-label">0{index + 1}</span></div>
              <h3>{title}</h3>
              <p className="practice-description">{description}</p>
              <ul className="practice-points">{points.map((point) => <li key={point}><FiCheck aria-hidden="true" /><span>{point}</span></li>)}</ul>
              <div className="practice-example"><p className="small-label">PROJECT EXAMPLE</p><p>{example}</p></div>
              <ul className="skill-tags" aria-label={`${title} skills`}>{skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}</ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="practice-workflow">
          <div className="practice-workflow-heading"><p className="eyebrow">HOW IT CONNECTS</p><h3>From a form to a stored enquiry.</h3><p>A simple example of the interface, API, and database working together.</p></div>
          <ol className="practice-flow" aria-label="Example enquiry workflow">
            {flow.map(({ title, Icon, description }, index) => (
              <li key={title}>
                <div className="practice-flow-node"><Icon aria-hidden="true" /><div><h4>{title}</h4><p>{description}</p></div></div>
                {index < flow.length - 1 && <FiArrowRight className="practice-flow-arrow" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
