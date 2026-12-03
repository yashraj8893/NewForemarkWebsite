import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface BuildCardItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export function BuildCardGrid({ items }: { items: BuildCardItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="associate-build-grid"
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
    >
      {items.map(({ icon: Icon, title, desc }, index) => (
        <motion.div
          key={title}
          className="associate-build-card-reveal"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
        >
          <article
            className={`associate-build-card cursor-target group ${index === activeIndex ? 'is-active' : ''}`}
            role="button"
            aria-pressed={index === activeIndex}
            tabIndex={0}
            onPointerEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setActiveIndex(index);
              }
            }}
          >
            <span className="associate-build-card__sheen" aria-hidden="true" />
            <div className="associate-build-card__icon" aria-hidden="true">
              <Icon size={30} strokeWidth={1.65} />
            </div>
            <div className="associate-build-card__copy">
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </article>
        </motion.div>
      ))}
    </motion.div>
  );
}
