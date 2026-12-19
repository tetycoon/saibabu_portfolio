import { motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { pillars, profile } from '../../data/profile';
import { EASE, fadeUp, stagger, viewportOnce } from '../../lib/motion';
import { useSmoothScroll } from '../../lib/SmoothScroll';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

function PillarBand() {
  const items = [...pillars, ...pillars, ...pillars, ...pillars];
  return (
    <div aria-hidden="true" className="marquee relative overflow-hidden border-y border-ice/10 bg-navy-900 py-6">
      <div className="marquee-track flex w-max items-center gap-10" style={{ ['--marquee-duration' as string]: '45s' }}>
        {items.map((p, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-5xl uppercase leading-none sm:text-7xl">
            <span className={i % 2 ? 'text-outline' : 'text-grad-silver'}>{p}</span>
            <span className="text-2xl text-ice">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const channels = [
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, external: false },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, external: false },
  { label: 'LinkedIn', value: 'in/rpsaibabu117585', href: profile.linkedin, external: true },
];

function EnquiryForm() {
  const [form, setForm] = useState({ name: '', org: '', message: '' });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Training enquiry${form.org ? ` — ${form.org}` : ''}`;
    const body = `Hello Mr. Saibabu,\n\n${form.message}\n\nRegards,\n${form.name}${form.org ? `\n${form.org}` : ''}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const field =
    'w-full rounded-sm border border-ice/20 bg-navy-850 px-4 py-3 text-sm text-white placeholder-dim outline-none transition-colors focus:border-ice';

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={viewportOnce}
      transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
      className="relative space-y-5 overflow-hidden rounded-sm border border-ice/25 bg-navy-900 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8)] sm:p-10"
      aria-label="Training enquiry"
    >
      <div className="hairline-center absolute inset-x-0 top-0 h-px" />
      <div className="absolute left-0 top-0 h-3 w-3 border-l border-t border-ice/60" />
      <div className="absolute right-0 top-0 h-3 w-3 border-r border-t border-ice/60" />
      <div className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-ice/60" />
      <div className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-ice/60" />

      <p className="text-[10px] uppercase tracking-[0.3em] text-ice">// Quick enquiry</p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-muted">Your name</span>
          <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-muted">Organization</span>
          <input className={field} value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} placeholder="Company / institution" autoComplete="organization" />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-muted">Training requirement</span>
        <textarea
          required
          rows={4}
          className={`${field} resize-none`}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Programme, audience size, preferred dates…"
        />
      </label>
      <button
        type="submit"
        className="group relative w-full overflow-hidden border border-ice/50 bg-navy-850 py-4 text-xs font-medium uppercase tracking-[0.25em] text-ice-soft transition-colors duration-500 hover:text-navy-950"
      >
        <span className="absolute inset-0 translate-y-full bg-ice-soft transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
        <span className="relative">Compose Email ↗</span>
      </button>
      <p className="text-[11px] font-light text-dim">Opens your email app with the details pre-filled, addressed to {profile.email}.</p>
    </motion.form>
  );
}

export function Contact() {
  const { scrollTo } = useSmoothScroll();
  return (
    <>
      <PillarBand />
      <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden px-6 pb-12 pt-24 sm:px-12 lg:px-20 lg:pt-32">
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-royal/15 blur-[180px]" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div id="contact-title" className="mb-12">
            <SectionHeading index="11" label="Contact" line1="Let's create better leaders" line2="and stronger teams." size="text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem]" />
          </div>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="mb-10 max-w-md text-xs font-light leading-relaxed text-muted sm:text-sm">
                For leadership programs, behavioural workshops, BFSI capability building or experiential learning, reach out directly.
              </p>

              <motion.ul variants={stagger(0.1, 0.1)} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mb-10 border-t border-ice/15">
                {channels.map((c) => (
                  <motion.li key={c.label} variants={fadeUp(16, 4, 0.9)} className="border-b border-ice/15">
                    <a
                      href={c.href}
                      target={c.external ? '_blank' : undefined}
                      rel={c.external ? 'noopener noreferrer' : undefined}
                      className="group relative flex items-center justify-between gap-4 overflow-hidden py-5"
                    >
                      <span className="absolute inset-0 origin-left scale-x-0 bg-navy-850 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                      <span className="relative w-20 text-[10px] uppercase tracking-[0.3em] text-dim">{c.label}</span>
                      <span className="relative flex-1 break-all font-display text-2xl uppercase leading-none tracking-wide text-white transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                        {c.label === 'Email' ? <span className="normal-case">{c.value}</span> : c.value}
                      </span>
                      <span className="relative text-ice transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="flex flex-wrap gap-3">
                <Button href={profile.phoneHref} icon="☎" ariaLabel={`Call ${profile.phone}`}>
                  Contact Now
                </Button>
                <Button href={`mailto:${profile.email}`} variant="ghost" icon="✉" ariaLabel={`Email ${profile.email}`}>
                  Email
                </Button>
                <Button href={profile.linkedin} variant="ghost" external ariaLabel="RP Saibabu on LinkedIn (opens in a new tab)">
                  LinkedIn
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EnquiryForm />
              <dl className="mt-8 grid grid-cols-2 gap-6 text-xs">
                <div>
                  <dt className="mb-1 text-[10px] uppercase tracking-[0.3em] text-dim">Based in</dt>
                  <dd className="text-ink">{profile.location}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-[10px] uppercase tracking-[0.3em] text-dim">Languages</dt>
                  <dd className="text-ink">{profile.languages.join(' · ')}</dd>
                </div>
              </dl>
            </div>
          </div>

          <footer className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-ice/10 pt-10 text-center sm:flex-row sm:text-left">
            <div>
              <span className="block font-display text-3xl tracking-wide text-grad-silver">RP SAIBABU</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-dim">Empowering People · Strengthening Teams · Driving Business Excellence</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-[10px] text-dim">© {new Date().getFullYear()} RP Saibabu</span>
              <button
                onClick={() => scrollTo('#top')}
                className="group flex items-center gap-2 border border-ice/25 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-muted transition-colors hover:border-ice hover:text-white"
              >
                Back to top <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
              </button>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
