import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, Compass, PenTool, Rocket } from 'lucide-react';
import './AutomationSections.css';
import './AutomationDeliveryPlaybook.css';
import './SoftwareDeliveryPlaybook.css';

const phases = [
  { name: 'Discovery', icon: Compass, title: 'Discovery & technical scoping', description: 'We agree on the scope, users, and technical needs.', outcome: 'A shared plan for what we’re building and why.', details: [
    'Project goals and scope',
    'System architecture',
    'Data and integration requirements',
    'Security considerations',
  ] },
  { name: 'Design', icon: PenTool, title: 'Wireframes & design', description: 'Review the key screens and user journeys before development.', outcome: 'A clear, reviewable design direction.', details: [
    'User flows and wireframes',
    'Interactive prototype',
    'Visual design system',
    'Responsive layouts',
  ] },
  { name: 'Build', icon: Code2, title: 'Full-stack development', description: 'Review working builds as we connect the interface, backend, and services.', outcome: 'Working software you can see and test.', details: [
    'Frontend components',
    'Backend and integrations',
    'Database implementation',
    'Staging builds and reviews',
  ] },
  { name: 'Test', icon: CheckCircle2, title: 'Testing & refinement', description: 'We test key workflows, speed, and layouts before release.', outcome: 'A more reliable, polished product.', details: [
    'Functional testing',
    'Responsive review',
    'Performance checks',
    'Final refinements',
  ] },
  { name: 'Launch', icon: Rocket, title: 'Launch & support', description: 'We deploy your software, verify the release, and support your team.', outcome: 'A smooth launch and a foundation for what comes next.', details: [
    'Deployment preparation',
    'Launch and verification',
    'Handover',
    'Ongoing support',
  ] },
];

const number = (n: number) => String(n).padStart(2, '0');

export const CinematicProcessWalkthrough = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const phase = phases[active];
  const PhaseIcon = phase.icon;

  const select = (index: number) => {
    setActive(index);
    const strip = tabs.current;
    const button = strip?.children[index] as HTMLElement | undefined;
    if (strip && button && strip.scrollWidth > strip.clientWidth) {
      const left = strip.scrollLeft + button.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth - button.offsetWidth) / 2;
      strip.scrollTo({ left: Math.max(0, Math.min(left, strip.scrollWidth - strip.clientWidth)), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="automation-design website-delivery-design">
      <section className="section delivery" aria-labelledby="dl-title">
        <div className="section-inner">
          <div className="eyebrow">Delivery lifecycle</div>
          <h2 id="dl-title">How we deliver<br />your software<span>.</span></h2>
          <p className="intro">From the first brief to launch and support.</p>

          <div className="ad2-shell website-delivery-shell">
            <div className="ad2-sidebar">
              <div className="ad2-sidebar-header"><span>Delivery phases</span><span>01 — 05</span></div>
              <div className="ad2-step-list" ref={tabs} aria-label="Delivery phases">
                {phases.map((entry, index) => {
                  const Icon = entry.icon;
                  return (
                    <button
                      type="button"
                      key={entry.name}
                      className={`ad2-step ${active === index ? 'is-active' : ''}`}
                      aria-pressed={active === index}
                      aria-label={`${number(index + 1)}: ${entry.name}`}
                      onPointerEnter={(event) => { if (event.pointerType === 'mouse') select(index); }}
                      onFocus={() => select(index)}
                      onClick={() => select(index)}
                    >
                      <span className="ad2-step-number">{number(index + 1)}</span>
                      <span className="ad2-step-icon"><Icon size={18} aria-hidden="true" /></span>
                      <span className="ad2-step-name">{entry.name}</span>
                      <ArrowRight size={17} className="ad2-step-arrow" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ad2-stage">
              <div key={phase.name} className="ad2-main website-delivery-main" aria-live="polite">
                <div className="ad2-headline">
                  <div className="ad2-phase-icon"><PhaseIcon size={24} aria-hidden="true" /></div>
                  <span>Phase {number(active + 1)}</span>
                </div>
                <h3>{phase.title}</h3>
                <p className="website-delivery-description">{phase.description}</p>

                <ul className="software-phase-scope">
                  {phase.details.map((title) => <li key={title}>{title}</li>)}
                </ul>
                <p className="software-phase-result"><strong>Outcome</strong> {phase.outcome}</p>
              </div>
              <div className="ad2-footer website-delivery-footer">
                <button type="button" disabled={active === 0} onClick={() => select(active - 1)} aria-label="Previous phase"><ArrowLeft size={18} /> Previous phase</button>
                <span>{number(active + 1)} / 05</span>
                <button type="button" disabled={active === phases.length - 1} onClick={() => select(active + 1)} aria-label="Next phase">Next phase <ArrowRight size={18} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CinematicProcessWalkthrough;
