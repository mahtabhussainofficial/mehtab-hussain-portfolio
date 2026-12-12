'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MessageSquare, Send } from 'lucide-react';
import { profileData, servicesData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function ContactSection() {
  const whatsappClean = profileData.whatsapp.replace(/[^0-9]/g, '');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: servicesData[0].title,
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${formData.service} — ${formData.name || 'Client'}`
  )}&body=${encodeURIComponent(
    `Hi Mehtab,\n\nName: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nProject Details:\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="dev-card relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 dark:border-zinc-800/80 dark:bg-[#0c0d12] sm:p-12 lg:p-14"
        >
          {/* Top-right subtle ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#9CE231]/10 blur-3xl dark:bg-[#9CE231]/5"
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            {/* Left Column: Pitch & Direct Channels */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1 text-xs font-medium text-neutral-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9CE231] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9CE231]" />
                  </span>
                  <span>Get In Touch</span>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-5xl">
                  Let&apos;s build something reliable together.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
                  {profileData.availability}. Share your goals, timeline, or
                  technical specs and I&apos;ll reply within 24 hours.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#9CE231]/60 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#5C8D12] dark:text-[#9CE231]" />
                    <span>{profileData.email}</span>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#5C8D12] dark:text-[#9CE231]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 opacity-60" />
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${whatsappClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#9CE231]/60 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#5C8D12] dark:text-[#9CE231]" />
                    <span>{profileData.whatsapp}</span>
                  </a>
                </div>

                <div className="pt-2">
                  <Link
                    href="/#services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#5C8D12] dark:text-zinc-400 dark:hover:text-[#9CE231]"
                  >
                    <span>Explore all freelance services</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Quick Inquiry Form */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50/80 p-6 dark:border-white/[0.08] dark:bg-[#12131a]">
              {submitted ? (
                <div className="flex h-full flex-col items-start justify-center py-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#9CE231] text-[#0A0A0A]">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
                    Inquiry Ready to Send
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                    Thanks, {formData.name}. Click below to open your email
                    client with your project details pre-filled, or message
                    directly on WhatsApp.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="btn-sweep-primary px-6 py-2.5 text-xs"
                    >
                      <span>Open Email Draft</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-sweep-outline px-5 py-2.5 text-xs"
                    >
                      <span>Edit Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-400"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Ali Raza"
                        className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] dark:border-white/[0.08] dark:bg-[#0c0d12] dark:text-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-400"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] dark:border-white/[0.08] dark:bg-[#0c0d12] dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-400"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] dark:border-white/[0.08] dark:bg-[#0c0d12] dark:text-white"
                    >
                      {servicesData.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title} ({s.timeline})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-400"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me about your product, goals, and timeline..."
                      className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] dark:border-white/[0.08] dark:bg-[#0c0d12] dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-sweep-primary w-full px-6 py-3 text-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Project Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
