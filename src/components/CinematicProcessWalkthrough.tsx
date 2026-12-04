import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Code2, Compass, PenTool, Rocket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import './SoftwareDeliveryPlaybook.css';

type Phase = {
  name: string;
  icon: LucideIcon;
  title: string;
  description: string;
  outcome: string;
  details: string[];
};

const phases: Phase[] = [
  { name: 'Discovery', icon: Compass, title: 'Plan', description: 'Define your project and users.', outcome: 'A clear plan.', details: ['Agree on the scope', 'Plan the technical setup'] },
  { name: 'Design', icon: PenTool, title: 'Design', description: 'Shape how your product looks and works.', outcome: 'A design ready to build.', details: ['Map out key screens', 'Review a working prototype'] },
  { name: 'Build', icon: Code2, title: 'Build', description: 'Build and connect your product.', outcome: 'Working software to review.', details: ['Build and connect the software', 'Review progress along the way'] },
  { name: 'Test', icon: CheckCircle2, title: 'Test', description: 'Check and improve your product.', outcome: 'A reliable product.', details: ['Check how everything works', 'Fix issues before launch'] },
  { name: 'Launch', icon: Rocket, title: 'Launch', description: 'Launch your product and support your team.', outcome: 'A smooth launch.', details: ['Get the product live', 'Hand over and provide support'] },
];
const pad = (n: number) => String(n).padStart(2, '0');

export const CinematicProcessWalkthrough = () => {
  const reduceMotion = useReducedMotion();
  return (
  <section className="software-delivery" aria-labelledby="software-delivery-title">
    <div className="software-delivery__inner">
      <header className="software-delivery__intro">
        <span className="software-delivery__eyebrow">DELIVERY LIFECYCLE</span>
        <div className="software-delivery__heading-row">
          <h2 id="software-delivery-title">How we deliver<br />your software<span>.</span></h2>
          <p>From the first brief to launch and support.</p>
        </div>
      </header>
      <div className="software-delivery__phase-label"><span>Delivery phases</span><span>01 — 05</span></div>
      <motion.div className="sd-phase-cards" initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
        {phases.map((phase, index) => {
          const Icon = phase.icon;
          return (
            <motion.div className="sd-phase-card-reveal" key={phase.name} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
            <article className="sd-phase-card">
              <div className="sd-phase-hex" aria-hidden="true">
                <div className="sd-phase-hex__inner"><Icon size={27} strokeWidth={1.7} /></div>
              </div>
              <div className="sd-phase-card__body"><span className="sd-phase-card__sheen" aria-hidden="true" />
                <div className="sd-phase-card__eyebrow">PHASE {pad(index + 1)} <span>—</span> {phase.name.toUpperCase()}</div>
                <h3>{phase.title}</h3>
                <p className="sd-phase-card__description">{phase.description}</p>
                <ul className="sd-phase-card__details">
                  {phase.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <div className="sd-phase-card__outcome"><span>OUTCOME</span><p>{phase.outcome}</p></div>
              </div>
            </article>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  </section>
  );
};

export default CinematicProcessWalkthrough;
