import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'What types of mobile applications do you build?',
    a: 'I specialize in cross-platform Android and iOS applications built with Flutter and Dart — including e-commerce, delivery & logistics rider apps, on-demand service booking, healthcare telemedicine, fintech loan workflows, and organizational platforms.',
  },
  {
    q: 'Do you handle both Google Play Store and Apple App Store deployment?',
    a: 'Yes. I manage the full release pipeline including ProGuard/R8 configuration, Android 10–16 compatibility testing, signing, store listing assets, and production submissions to Google Play Console and App Store Connect.',
  },
  {
    q: 'Which backend stacks and third-party SDKs have you integrated?',
    a: 'I regularly collaborate with backend teams across PHP, Java Spring Boot, Laravel, .NET, Python, and Node.js REST APIs, alongside Firebase (Auth, Firestore, Cloud Messaging, real-time chat), Razorpay payments, Agora audio/video calling, Google Maps, and Aadhaar/PAN/CIBIL verification flows.',
  },
  {
    q: 'How do you structure Flutter codebases for long-term maintainability?',
    a: 'I use clean MVC/MVVM modular folder architecture with GetX (as well as Provider, Riverpod, or BLoC depending on team conventions), reusable responsive UI widgets, secure session persistence, and offline-capable sync where needed.',
  },
  {
    q: 'Are you available for full-time roles or freelance mobile projects?',
    a: 'Yes — feel free to reach out via the contact form below or email directly with details about the role, project scope, and expected timeline.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-hairline bg-obsidian py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="editorial-label">FAQ</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.035em] text-ivory">
              Common questions.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slateMuted">
              Quick answers on mobile architecture, store releases, backend collaboration, and availability.
            </p>
          </div>

          <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div key={item.q} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : idx)}
                    aria-expanded={open}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-bold text-ivory sm:text-lg">{item.q}</span>
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline text-ivory">
                      {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 pr-8 text-sm leading-[1.8] text-slateMuted sm:text-[15px]">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
