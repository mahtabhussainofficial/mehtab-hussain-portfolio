'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { profileData, servicesData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];
const TOTAL_STEPS = 4;

const serviceOptions = [
  ...servicesData.map((s) => s.title),
  'Custom / Other',
];

export default function ContactSection() {
  const whatsappClean = profileData.whatsapp.replace(/[^0-9]/g, '');
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    service: servicesData[0].title,
    name: '',
    email: '',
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

  const validateCurrentStep = () => {
    if (step === 1 && !formData.name.trim()) {
      setError('Please enter your name to continue.');
      return false;
    }
    if (step === 2) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
      if (!emailOk) {
        setError('Please enter a valid email address.');
        return false;
      }
    }
    if (step === 3 && !formData.message.trim()) {
      setError('Please share a short brief about your project.');
      return false;
    }
    setError('');
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (step < TOTAL_STEPS - 1) {
      setDirection(1);
      setStep((prev) => prev + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handleBack = () => {
    setError('');
    if (submitted) {
      setSubmitted(false);
      return;
    }
    if (step > 0) {
      setDirection(-1);
      setStep((prev) => prev - 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && step !== 3) {
      e.preventDefault();
      handleNext();
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(0);
    setDirection(-1);
    setError('');
    setFormData({
      service: servicesData[0].title,
      name: '',
      email: '',
      message: '',
    });
  };

  const inquiryText = `Hi Mehtab,\n\nService: ${formData.service}\nName: ${formData.name}\nEmail: ${formData.email}\n\nProject Brief:\n${formData.message}`;

  const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${formData.service} — ${formData.name || 'Client'}`
  )}&body=${encodeURIComponent(inquiryText)}`;

  const whatsappHref = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    inquiryText
  )}`;

  const progressPercent = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <section
      id="contact"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8"
        >
          {/* Intro Block (Top on Mobile, Left-Top on Laptop) */}
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
              <p className="text-xs font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                Get In Touch
              </p>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-[2.75rem]">
              Let&apos;s build something reliable together.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
              Answer four quick steps to share your project brief, or reach out
              directly via email or WhatsApp.
            </p>
          </div>

          {/* Interactive Card (2nd on Mobile, Right Column on Laptop) */}
          <div className="min-w-0 rounded-3xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0f1015] sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="py-2"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#9CE231] text-[#0A0A0A]">
                  <Check className="h-5 w-5" />
                </span>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
                  Ready to send, {formData.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                  Your inquiry for{' '}
                  <span className="font-semibold text-[#0A0A0A] dark:text-white">
                    {formData.service}
                  </span>{' '}
                  is pre-filled. Choose how you&apos;d like to send it:
                </p>

                <div className="mt-6 space-y-2 border-y border-neutral-200 py-4 text-xs text-neutral-600 dark:border-white/[0.08] dark:text-zinc-400">
                  <p>
                    <span className="font-semibold text-[#0A0A0A] dark:text-white">
                      From:
                    </span>{' '}
                    {formData.name} ({formData.email})
                  </p>
                  <p className="line-clamp-3">
                    <span className="font-semibold text-[#0A0A0A] dark:text-white">
                      Brief:
                    </span>{' '}
                    {formData.message}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={mailtoHref}
                    className="btn-sweep-primary w-full px-6 py-3 text-sm sm:w-auto"
                  >
                    <span>Send via Email</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sweep-outline w-full px-6 py-3 text-sm sm:w-auto"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-5 flex items-center gap-5 text-xs font-semibold text-neutral-600 dark:text-zinc-400">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="transition-colors hover:text-[#0A0A0A] dark:hover:text-white"
                  >
                    Edit brief
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="transition-colors hover:text-[#0A0A0A] dark:hover:text-white"
                  >
                    Start new inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <div onKeyDown={handleKeyDown}>
                {/* Step Progress Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-neutral-600 dark:text-zinc-400">
                    <span>
                      Step {step + 1} of {TOTAL_STEPS}
                    </span>
                    {step > 0 && step < 3 && (
                      <span className="hidden text-neutral-600 dark:text-zinc-400 sm:inline">
                        Press Enter ↵
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full bg-[#9CE231]"
                      initial={false}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.35, ease: EASE }}
                    />
                  </div>
                </div>

                {/* Single Active Question */}
                <div className="min-h-[210px] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    {step === 0 && (
                      <motion.div
                        key="step-0"
                        initial={{ opacity: 0, x: direction * 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction * -18 }}
                        transition={{ duration: 0.25, ease: EASE }}
                      >
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-2xl">
                          What would you like to build?
                        </h3>
                        <p className="mt-1.5 text-sm text-neutral-600 dark:text-zinc-400">
                          Select the service that best fits your project.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2.5">
                          {serviceOptions.map((title) => {
                            const active = formData.service === title;
                            return (
                              <button
                                key={title}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                  setFormData({ ...formData, service: title })
                                }
                                className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors sm:py-2 sm:text-sm ${
                                  active
                                    ? 'border-[#9CE231] bg-[#9CE231] text-[#0A0A0A]'
                                    : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20'
                                }`}
                              >
                                {title}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: direction * 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction * -18 }}
                        transition={{ duration: 0.25, ease: EASE }}
                      >
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-2xl">
                          What&apos;s your name?
                        </h3>
                        <p className="mt-1.5 text-sm text-neutral-600 dark:text-zinc-400">
                          So I know who I&apos;m speaking with.
                        </p>

                        <input
                          type="text"
                          aria-label="Your name"
                          autoFocus
                          value={formData.name}
                          onChange={(e) => {
                            setError('');
                            setFormData({ ...formData, name: e.target.value });
                          }}
                          placeholder="e.g. Ali Raza"
                          className="mt-6 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-base text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] focus:bg-white dark:border-white/[0.08] dark:bg-[#050507] dark:text-white dark:focus:border-[#9CE231]"
                        />
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: direction * 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction * -18 }}
                        transition={{ duration: 0.25, ease: EASE }}
                      >
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-2xl">
                          Where can I reach you, {formData.name.trim() || 'friend'}?
                        </h3>
                        <p className="mt-1.5 text-sm text-neutral-600 dark:text-zinc-400">
                          Enter your email address for the reply.
                        </p>

                        <input
                          type="email"
                          aria-label="Email address"
                          autoFocus
                          value={formData.email}
                          onChange={(e) => {
                            setError('');
                            setFormData({ ...formData, email: e.target.value });
                          }}
                          placeholder="you@company.com"
                          className="mt-6 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-base text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] focus:bg-white dark:border-white/[0.08] dark:bg-[#050507] dark:text-white dark:focus:border-[#9CE231]"
                        />
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: direction * 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction * -18 }}
                        transition={{ duration: 0.25, ease: EASE }}
                      >
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-2xl">
                          Tell me about your project
                        </h3>
                        <p className="mt-1.5 text-sm text-neutral-600 dark:text-zinc-400">
                          Share your goals, key features, or target timeline.
                        </p>

                        <textarea
                          rows={4}
                          aria-label="Project brief"
                          autoFocus
                          value={formData.message}
                          onChange={(e) => {
                            setError('');
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            });
                          }}
                          placeholder="I'm looking to build..."
                          className="mt-5 w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-base text-[#0A0A0A] outline-none transition-colors focus:border-[#9CE231] focus:bg-white dark:border-white/[0.08] dark:bg-[#050507] dark:text-white dark:focus:border-[#9CE231]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {error && (
                    <p
                      role="alert"
                      className="mt-3 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {error}
                    </p>
                  )}
                </div>

                {/* Step Controls */}
                <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-5 dark:border-white/[0.08]">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white sm:text-sm"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="text-xs text-neutral-600 dark:text-zinc-400">
                      Takes under 1 min
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-sweep-primary px-6 py-3 text-xs sm:text-sm"
                  >
                    <span>
                      {step === TOTAL_STEPS - 1 ? 'Review & Send' : 'Continue'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Direct Channels (Below Form on Mobile, Left-Bottom on Laptop) */}
          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <div className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex w-full items-center justify-between gap-3 py-4 text-left transition-colors"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-neutral-600 dark:text-zinc-400">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[#0A0A0A] dark:text-white">
                      {profileData.email}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-neutral-500 transition-colors group-hover:text-[#456E09] dark:text-zinc-400 dark:group-hover:text-[#9CE231]">
                  {copied ? (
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
                </span>
              </button>

              <a
                href={`https://wa.me/${whatsappClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                  <div>
                    <p className="text-xs font-medium text-neutral-600 dark:text-zinc-400">
                      WhatsApp &amp; Phone
                    </p>
                    <p className="text-sm font-semibold text-[#0A0A0A] dark:text-white">
                      {profileData.whatsapp}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#456E09] dark:group-hover:text-[#9CE231]" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-neutral-600 dark:text-zinc-400">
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
        </motion.div>
      </div>
    </section>
  );
}
