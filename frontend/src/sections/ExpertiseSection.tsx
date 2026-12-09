import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const EXPERTISE_ITEMS = [
  {
    num: '01',
    title: 'Mobile Application Development',
    description:
      'End-to-end Android and iOS engineering with Flutter and Dart — from initial architecture through Google Play and App Store launch.',
  },
  {
    num: '02',
    title: 'UI Engineering',
    description:
      'Responsive, reusable widget systems and smooth 60 FPS interfaces tailored for readability, clarity, and consistency across device sizes.',
  },
  {
    num: '03',
    title: 'Backend & API Integration',
    description:
      'Reliable integration with REST APIs, Firebase Authentication, Firestore, Cloud Messaging, payment gateways (Razorpay), Agora, and KYC services.',
  },
  {
    num: '04',
    title: 'Application Architecture',
    description:
      'Maintainable MVC / MVVM codebases using GetX state management, offline-first synchronization, and clean modular separation.',
  },
  {
    num: '05',
    title: 'Optimization & Delivery',
    description:
      'Performance profiling, Android 10–16 device compatibility, ProGuard/R8 release configuration, and direct stakeholder collaboration.',
  },
];

export const ExpertiseSection: React.FC = () => {
  return (
    <section id="expertise" className="border-b border-hairline bg-midnight py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="editorial-label">EXPERTISE</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ivory">
              Capabilities &amp; craft.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slateMuted sm:text-base">
            Focused engineering disciplines developed across nearly five years of building and shipping production software.
          </p>
        </div>

        <div className="divide-y divide-hairline border-b border-hairline">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group grid items-baseline gap-4 py-8 transition-colors hover:bg-obsidian/60 sm:px-4 lg:grid-cols-12"
            >
              <div className="lg:col-span-1">
                <span className="font-mono text-xs text-slateMuted">{item.num}</span>
              </div>
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-bold text-ivory transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                  {item.title}
                </h3>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-slateMuted sm:text-base">{item.description}</p>
              </div>
              <div className="hidden justify-end lg:col-span-1 lg:flex">
                <ArrowUpRight className="h-4 w-4 text-slateMuted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ivory group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
