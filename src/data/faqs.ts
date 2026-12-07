export interface FAQItem {
  q: string;
  a: string;
}

export const faqs: FAQItem[] = [
  {
    q: "What kind of projects does Foremark take on?",
    a: "We build custom web apps, SaaS platforms, and business automation systems—from early-stage MVPs to full-scale enterprise software."
  },
  {
    q: "How long does a typical project take?",
    a: "Most MVPs and websites launch in 3–6 weeks, while larger SaaS platforms and custom integrations typically take 8–12 weeks."
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work with startups and businesses globally across the US, UK, Europe, and the Middle East with async-friendly communication."
  },
  {
    q: "What technologies do you use?",
    a: "Our core stack includes React, Next.js, TypeScript, Node.js, Python, PostgreSQL, and cloud deployments on AWS and Vercel."
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes. We audit your existing code, fix performance or architecture bottlenecks, and ship new features without starting from scratch."
  },
];
