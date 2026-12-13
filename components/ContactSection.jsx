'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profileData, servicesData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

const serviceOptions = [
  ...servicesData.map((s) => s.title),
  'Custom / Other',
];

export default function ContactSection({ isStandalonePage = false }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const selectedService = formData.service || 'General Inquiry';

  const inquiryText = `Hi Mehtab,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nService: ${selectedService}\n\nMessage:\n${formData.message.trim()}`;

  const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    `${selectedService} — ${formData.name.trim() || 'Inquiry'}`
  )}&body=${encodeURIComponent(inquiryText)}`;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    if (!emailOk) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!formData.message.trim()) {
      setError('Please write a short message.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
    setFormData({
      name: '',
      email: '',
      service: '',
      message: '',
    });
  };

  const HeadingTag = isStandalonePage ? 'h1' : 'h2';

  return (
    <section
      id="contact"
      className={`${
        isStandalonePage
          ? 'py-10 sm:py-14 lg:py-16'
          : 'section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
        >
          {/* Left Column */}
          <div className="min-w-0 lg:pt-2">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
              <p className="text-xs font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                Contact
              </p>
            </div>

            <HeadingTag className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-[2.75rem]">
              Let&apos;s work together.
            </HeadingTag>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
              Have a project in mind or want to discuss a build? Send a message
              or reach out directly.
            </p>

            {/* Simple Inline Author Row */}
            <div className="mt-7 flex items-center gap-3.5">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-neutral-200 dark:border-white/10">
                <Image
                  src={profileData.avatar}
                  alt={profileData.name}
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0A0A0A] dark:text-white">
                  {profileData.name}
                </p>
                <p className="text-xs text-neutral-600 dark:text-zinc-400">
                  {profileData.role}
                </p>
              </div>
            </div>

            {/* Direct Info */}
            <div className="mt-7 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500 dark:text-zinc-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="block truncate text-sm font-semibold text-[#0A0A0A] transition-colors hover:text-[#456E09] dark:text-white dark:hover:text-[#9CE231]"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#456E09] dark:text-zinc-400 dark:hover:text-[#9CE231]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#456E09] dark:text-[#9CE231]" />
                      <span className="text-[#456E09] dark:text-[#9CE231]">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 py-4">
                <MapPin className="h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                <div className="min-w-0">
                  <p className="text-xs text-neutral-500 dark:text-zinc-400">
                    Location
                  </p>
                  <p className="truncate text-sm font-semibold text-[#0A0A0A] dark:text-white">
                    {profileData.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-zinc-400">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#0A0A0A] dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#0A0A0A] dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Form Card */}
          <div className="min-w-0 rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0f1015] sm:p-8">
            {submitted ? (
              <div className="py-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#9CE231] text-[#0A0A0A]">
                  <Check className="h-5 w-5" />
                </span>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
                  Ready to send, {formData.name.trim()}
                </h3>

                <p className="mt-2 text-sm text-neutral-600 dark:text-zinc-400">
                  Your message for {profileData.name} is pre-filled and ready to
                  open in your email app.
                </p>

                <div className="mt-6 space-y-2 border-y border-neutral-200 py-4 text-xs text-neutral-600 dark:border-white/[0.08] dark:text-zinc-400">
                  <p>
                    <span className="font-semibold text-[#0A0A0A] dark:text-white">
                      From:
                    </span>{' '}
                    {formData.name.trim()} ({formData.email.trim()})
                  </p>
                  <p>
                    <span className="font-semibold text-[#0A0A0A] dark:text-white">
                      Service:
                    </span>{' '}
                    {selectedService}
                  </p>
                  <p className="whitespace-pre-line">
                    <span className="font-semibold text-[#0A0A0A] dark:text-white">
                      Message:
                    </span>{' '}
                    {formData.message.trim()}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={mailtoHref}
                    className="btn-sweep-primary px-6 py-3 text-sm"
                  >
                    <span>Open Email App</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-2xl">
                  Send a message
                </h3>

                <div className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-[#0A0A0A] dark:text-zinc-200"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => {
                          setError('');
                          setFormData({ ...formData, name: e.target.value });
                        }}
                        placeholder="Ali Raza"
                        className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-[#0A0A0A] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#9CE231] focus:bg-white dark:border-white/[0.08] dark:bg-[#050507] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#9CE231]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-[#0A0A0A] dark:text-zinc-200"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => {
                          setError('');
                          setFormData({ ...formData, email: e.target.value });
                        }}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-[#0A0A0A] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#9CE231] focus:bg-white dark:border-white/[0.08] dark:bg-[#050507] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#9CE231]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-xs font-semibold text-[#0A0A0A] dark:text-zinc-200"
                    >
                      Service
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full appearance-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 pr-10 text-sm text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] focus:bg-white dark:border-white/[0.08] dark:bg-[#050507] dark:text-white dark:focus:border-[#9CE231]"
                      >
                        <option value="">Select a service (optional)</option>
                        {serviceOptions.map((title) => (
                          <option key={title} value={title}>
                            {title}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500 dark:text-zinc-400" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold text-[#0A0A0A] dark:text-zinc-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => {
                        setError('');
                        setFormData({ ...formData, message: e.target.value });
                      }}
                      placeholder="Tell me about your project..."
                      className="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-[#0A0A0A] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#9CE231] focus:bg-white dark:border-white/[0.08] dark:bg-[#050507] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#9CE231]"
                    />
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="mt-3 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {error}
                  </p>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    className="btn-sweep-primary px-7 py-3 text-sm"
                  >
                    <span>Send message</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
