import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, Send } from 'lucide-react';
import { portfolioApi } from '../services/api';
import type { Profile } from '../types/portfolio';

export const ContactSection: React.FC<{ profile: Profile }> = ({ profile }) => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', honeypot: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (form.name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please share at least a brief description (10+ characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await portfolioApi.submitContact(form);
      setSuccess(res.message);
      setForm({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch (err: unknown) {
      const detail =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ||
        'Unable to send message right now. Please try emailing directly.';
      setError(typeof detail === 'string' ? detail : 'Validation error. Please check your inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-b border-hairline bg-midnight py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="border-b border-hairline pb-8">
          <p className="editorial-label">CONTACT</p>
          <h2 className="mt-3 max-w-3xl font-display text-[clamp(2.15rem,5vw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ivory">
            Let&apos;s build something meaningful together.
          </h2>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-[1.75] text-slateMuted">
              Have a mobile app idea, an engineering role, or a product you want to ship cleanly on Android and iOS? Send a message or reach out directly.
            </p>

            <div className="mt-8 divide-y divide-hairline border-y border-hairline">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between gap-3 py-4 text-sm font-medium text-ivory"
              >
                <div className="min-w-0">
                  <span className="editorial-label block">Email</span>
                  <span className="mt-1 block break-all group-hover:underline">{profile.email}</span>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slateMuted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" />
              </a>

              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="group flex items-center justify-between py-4 text-sm font-medium text-ivory"
              >
                <div>
                  <span className="editorial-label block">Phone</span>
                  <span className="mt-1 block group-hover:underline">{profile.phone}</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slateMuted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" />
              </a>

              {profile.social_links?.linkedin && (
                <a
                  href={profile.social_links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-sm font-medium text-ivory"
                >
                  <div>
                    <span className="editorial-label block">LinkedIn</span>
                    <span className="mt-1 block group-hover:underline">Connect on LinkedIn</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slateMuted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" />
                </a>
              )}

              {profile.social_links?.github && (
                <a
                  href={profile.social_links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-sm font-medium text-ivory"
                >
                  <div>
                    <span className="editorial-label block">GitHub</span>
                    <span className="mt-1 block group-hover:underline">View GitHub repositories</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slateMuted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" />
                </a>
              )}

              <div className="py-4">
                <span className="editorial-label block">Location</span>
                <span className="mt-1 block text-sm text-slateMuted">{profile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form (Preserves existing FastAPI + MongoDB integration) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="border border-hairline bg-obsidian p-6 sm:p-10">
              <p className="editorial-label">Send an inquiry</p>

              {/* Hidden Honeypot Spam Trap */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="editorial-label block">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-2.5 w-full border-b border-hairline bg-transparent pb-3 text-sm text-ivory placeholder-slateMuted/70 outline-none transition-colors focus:border-ivory"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="editorial-label block">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="mt-2.5 w-full border-b border-hairline bg-transparent pb-3 text-sm text-ivory placeholder-slateMuted/70 outline-none transition-colors focus:border-ivory"
                  />
                </div>
              </div>

              <div className="mt-7">
                <label htmlFor="contact-subject" className="editorial-label block">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Mobile application / Flutter engineering opportunity"
                  className="mt-2.5 w-full border-b border-hairline bg-transparent pb-3 text-sm text-ivory placeholder-slateMuted/70 outline-none transition-colors focus:border-ivory"
                />
              </div>

              <div className="mt-7">
                <label htmlFor="contact-message" className="editorial-label block">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project, goals, or timeline..."
                  className="mt-2.5 w-full resize-none border-b border-hairline bg-transparent pb-3 text-sm text-ivory placeholder-slateMuted/70 outline-none transition-colors focus:border-ivory"
                />
              </div>

              {success && (
                <div className="mt-6 flex items-center gap-3 border border-emerald-600/30 bg-emerald-600/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              {error && (
                <div className="mt-6 flex items-center gap-3 border border-rose-600/30 bg-rose-600/10 p-4 text-sm text-rose-700 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="mt-8">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-obsidian transition-opacity hover:opacity-85 disabled:opacity-55 sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitting ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
