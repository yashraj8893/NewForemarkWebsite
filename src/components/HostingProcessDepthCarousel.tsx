import { useState } from 'react';
import { Activity, Database, GitBranch, Lock, Server } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import './HostingProcessDepthCarousel.css';

export interface HostingProcessStep {
  step: string;
  phaseBadge: string;
  title: string;
  description: string;
  icon: LucideIcon;
  pills: string[];
}

export const hostingProcessSteps: HostingProcessStep[] = [
  {
    step: '01',
    phaseBadge: 'PHASE 01 · REVIEW',
    title: 'Review your current setup',
    description: 'We look at how your systems are used, expected traffic, security needs, and budget before recommending a setup.',
    icon: Server,
    pills: ['Current setup', 'Expected traffic', 'Budget & security']
  },
  {
    step: '02',
    phaseBadge: 'PHASE 02 · PLAN',
    title: 'Design a secure setup',
    description: 'We plan how servers and databases fit together, set access rules, and document the setup so it can be rebuilt consistently.',
    icon: Lock,
    pills: ['Network & access', 'Infrastructure plan', 'Recovery plan']
  },
  {
    step: '03',
    phaseBadge: 'PHASE 03 · TEST',
    title: 'Test before launch',
    description: 'We prepare a separate test environment, check data and certificates, and rehearse recovery before anything changes for customers.',
    icon: Database,
    pills: ['Test environment', 'Data checks', 'Recovery practice']
  },
  {
    step: '04',
    phaseBadge: 'PHASE 04 · LAUNCH',
    title: 'Launch the new setup safely',
    description: 'We shift traffic in stages and check the new setup as it goes live, with a quick way to switch back if something goes wrong.',
    icon: GitBranch,
    pills: ['Staged rollout', 'Live checks', 'Quick rollback']
  },
  {
    step: '05',
    phaseBadge: 'PHASE 05 · MAINTAIN',
    title: 'Keep it secure and running',
    description: 'We monitor performance, apply security updates, and check backups to keep your systems healthy.',
    icon: Activity,
    pills: ['Monitoring', 'Security updates', 'Backup checks']
  }
];

export const HostingProcessDepthCarousel = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="hosting-lifecycle" aria-labelledby="hosting-lifecycle-title">
      <div className="hosting-lifecycle__inner">
        <header className="hosting-lifecycle__intro">
          <span className="hosting-lifecycle__eyebrow">Process &amp; Lifecycle</span>
          <h2 id="hosting-lifecycle-title">How We Deliver: Cloud &amp; Server Engineering</h2>
          <p>A straightforward process to plan, test, launch, and look after your cloud and servers.</p>
        </header>

        <ol className="hosting-lifecycle__list">
          {hostingProcessSteps.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeStep === index;

            return (
              <li key={item.step} className="hosting-lifecycle__list-item">
                <article
                  className={`hosting-lifecycle__card ${isActive ? 'is-active' : ''}`}
                  onPointerEnter={() => setActiveStep(index)}
                >
                  <span className="hosting-lifecycle__icon" aria-hidden="true">
                    <span className="hosting-lifecycle__icon-inner"><Icon size={22} strokeWidth={1.7} /></span>
                  </span>
                  <div className="hosting-lifecycle__copy">
                    <div className="hosting-lifecycle__meta">
                      <span className="hosting-lifecycle__phase">{item.phaseBadge}</span>
                      <span className="hosting-lifecycle__count">{item.step} / 05</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul className="hosting-lifecycle__tags" aria-label={`${item.title} key areas`}>
                      {item.pills.map((pill) => <li key={pill}>{pill}</li>)}
                    </ul>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default HostingProcessDepthCarousel;
