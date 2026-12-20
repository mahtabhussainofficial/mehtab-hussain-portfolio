'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  MapPin,
} from 'lucide-react';
import { profileData } from '@/data/portfolioData';

const topicOptions = [
  'AI & LLM Systems',
  'Full-Stack Web Apps',
  'Backend & API Engineering',
  'Data & Analytics Pipelines',
  'Internship / Engineering Role',
  'Other',
];

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [botcheck, setBotcheck] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || botcheck) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      setSubmitStatus(null);
      setError('Please enter your name.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailOk) {
      setSubmitStatus(null);
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setSubmitStatus(null);
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    setError('');
    setSubmitStatus(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      console.warn('NEXT_PUBLIC_WEB3FORMS_KEY is missing.');
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          service: selectedService,
          message: trimmedMessage,
          subject: `New portfolio inquiry from ${trimmedName}`,
          from_name: 'Portfolio Contact Form',
          botcheck,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setSubmitStatus('error');
        return;
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', service: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      {/* Left Column: Heading, Intro, Direct Email & Social Pills */}
      <div className="flex flex-col space-y-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg3)]">
            06 / Contact
          </p>
          <h2 className="mt-3 font-sans text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl lg:text-[3.25rem]">
            Let&apos;s build{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              something good.
            </span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--fg2)] sm:text-base">
            Open to AI/ML engineering roles, internships, and interesting software builds.
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg3)]">
              Direct Email
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profileData.email}`}
                className="border-b border-[var(--accent)] pb-0.5 font-sans text-lg font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)] sm:text-xl"
              >
                {profileData.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line2)] bg-[var(--card)] px-3 py-1 font-mono text-[11px] text-[var(--fg2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--leaf)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line2)] bg-[var(--card)] px-4 py-2 font-mono text-xs text-[var(--fg2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line2)] bg-[var(--card)] px-4 py-2 font-mono text-xs text-[var(--fg2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/70 px-4 py-2 font-mono text-xs text-[var(--fg3)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{profileData.location}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Clean Editorial Contact Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4 rounded-2xl border border-[var(--line2)] bg-[var(--card)] p-6 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.6)] sm:p-8"
      >
        <input
          type="checkbox"
          name="botcheck"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg3)]"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your name"
              className="w-full rounded-xl border border-[var(--line2)] bg-[var(--bg2)] px-4 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg3)] transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg3)]"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[var(--line2)] bg-[var(--bg2)] px-4 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg3)] transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg3)]"
          >
            Topic
          </label>
          <div className="relative">
            <select
              id="contact-topic"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full appearance-none rounded-xl border border-[var(--line2)] bg-[var(--bg2)] px-4 py-2.5 pr-10 text-sm text-[var(--fg)] transition-colors focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="">Select a topic (optional)</option>
              {topicOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg3)]" />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg3)]"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell me about your project, role, or idea..."
            className="w-full resize-none rounded-xl border border-[var(--line2)] bg-[var(--bg2)] px-4 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg3)] transition-colors focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="font-mono text-xs text-red-400">
            {error}
          </p>
        )}

        {submitStatus === 'success' && (
          <p role="status" className="font-mono text-xs text-[var(--leaf)]">
            Message sent! I&apos;ll get back to you soon.
          </p>
        )}

        {submitStatus === 'error' && (
          <p role="alert" className="font-mono text-xs text-red-400">
            Could not send right now. Please email me directly at {profileData.email}.
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="hero-btn amber w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
