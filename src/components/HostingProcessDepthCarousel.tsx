import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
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
    phaseBadge: 'PHASE 01 REVIEW',
    title: 'Review your current setup',
    description: 'We look at how your systems are used, expected traffic, security needs, and budget before recommending a setup.',
    icon: Server,
    pills: ['Current setup', 'Expected traffic', 'Budget & security']
  },
  {
    step: '02',
    phaseBadge: 'PHASE 02 PLAN',
    title: 'Design a secure setup',
    description: 'We plan how servers and databases fit together, set access rules, and document the setup so it can be rebuilt consistently.',
    icon: Lock,
    pills: ['Network & access', 'Infrastructure plan', 'Recovery plan']
  },
  {
    step: '03',
    phaseBadge: 'PHASE 03 TEST',
    title: 'Test before launch',
    description: 'We prepare a separate test environment, check data and certificates, and rehearse recovery before anything changes for customers.',
    icon: Database,
    pills: ['Test environment', 'Data checks', 'Recovery practice']
  },
  {
    step: '04',
    phaseBadge: 'PHASE 04 LAUNCH',
    title: 'Launch the new setup safely',
    description: 'We shift traffic in stages and check the new setup as it goes live, with a quick way to switch back if something goes wrong.',
    icon: GitBranch,
    pills: ['Staged rollout', 'Live checks', 'Quick rollback']
  },
  {
    step: '05',
    phaseBadge: 'PHASE 05 MAINTAIN',
    title: 'Keep it secure and running',
    description: 'We monitor performance, apply security updates, and check backups to keep your systems healthy.',
    icon: Activity,
    pills: ['Monitoring', 'Security updates', 'Backup checks']
  }
];

const HostingPhase = ({ item, last }: { item: HostingProcessStep; last: boolean }) => {
  const row = useRef<HTMLLIElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: row, offset: ['start 55%', 'end 55%'] });
  const markerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const Icon = item.icon;

  return (
    <li ref={row} className="hosting-phase">
      {!last && (
        <span className="hosting-phase__rail" aria-hidden="true">
          {!reduceMotion && <motion.span style={{ scaleY: scrollYProgress }} />}
        </span>
      )}
      <span className="hosting-phase__marker" aria-hidden="true">
        <motion.span className="hosting-phase__ink" style={{ opacity: reduceMotion ? 0 : markerOpacity }} />
        <Icon size={22} strokeWidth={1.65} />
      </span>
      <div className="hosting-phase__body">
        <div className="hosting-phase__meta">
          <span>{item.phaseBadge}</span>
          <span className="hosting-phase__count">{item.step} / {String(hostingProcessSteps.length).padStart(2, '0')}</span>
        </div>
        <h3 className="font-display text-lg sm:text-xl tracking-tight mb-2">{item.title}</h3>
        <p className="text-sm sm:text-base text-portfolio-muted leading-relaxed">{item.description}</p>
        <ul className="hosting-phase__tags" aria-label={`${item.title} key areas`}>
          {item.pills.map((pill) => <li key={pill}>{pill}</li>)}
        </ul>
      </div>
    </li>
  );
};

export const HostingProcessDepthCarousel = () => {
  return (
    <section className="hosting-lifecycle" aria-labelledby="hosting-lifecycle-title">
      <div className="hosting-lifecycle__inner">
        <header className="hosting-lifecycle__intro">
          <span className="section-label">Process &amp; Lifecycle</span>
          <h2 id="hosting-lifecycle-title" className="font-display text-2xl sm:text-3xl md:text-4xl tracking-tight leading-tight mb-4">How We Deliver: Cloud &amp; Server Engineering</h2>
          <p className="text-portfolio-muted text-base leading-relaxed">A straightforward process to plan, test, launch, and look after your cloud and servers.</p>
        </header>

        <ol className="hosting-lifecycle__list">
          {hostingProcessSteps.map((item, index) => (
            <HostingPhase key={item.step} item={item} last={index === hostingProcessSteps.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HostingProcessDepthCarousel;
