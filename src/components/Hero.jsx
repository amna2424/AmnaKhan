import { ArrowRight } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { DynamicIcon, LinkedInIcon } from './Icons'

const PARTICLES = [
  { top: '18%', left: '14%', size: 3, delay: '0s', dur: '7s' },
  { top: '28%', left: '82%', size: 2.5, delay: '1.2s', dur: '6s' },
  { top: '62%', left: '11%', size: 2, delay: '0.7s', dur: '8s' },
  { top: '72%', left: '88%', size: 3, delay: '2.1s', dur: '7.5s' },
  { top: '44%', left: '24%', size: 2, delay: '1.8s', dur: '6.5s' },
  { top: '22%', left: '66%', size: 2, delay: '0.4s', dur: '9s' },
  { top: '78%', left: '30%', size: 2.5, delay: '2.8s', dur: '7s' },
  { top: '38%', left: '74%', size: 2, delay: '1.5s', dur: '8.2s' },
  { top: '54%', left: '92%', size: 2, delay: '0.9s', dur: '6.8s' },
  { top: '12%', left: '42%', size: 2.5, delay: '2.4s', dur: '8.5s' },
]

function StatCard({ stat, className = '' }) {
  return (
    <div
      className={`glass-strong flex w-60 items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-all duration-300 hover:border-primary/45 ${className}`}
    >
      <div className="min-w-0">
        <p className="font-stats text-2xl font-semibold tracking-tight text-primary">
          {stat.value}
        </p>
        <p className="mt-0.5 text-xs text-muted">{stat.label}</p>
      </div>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
        {stat.pulse ? (
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
          </span>
        ) : (
          <DynamicIcon name={stat.icon} className="h-4 w-4" />
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-24 md:px-12"
    >
      {/* Fine architectural grid fade */}
      <div aria-hidden="true" className="hero-fine-grid pointer-events-none absolute inset-0" />

      {/* Dual centered electric-cobalt radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-3xl animate-pulse-glow"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 62, 182, 0.48) 0%, rgba(66, 127, 247, 0.14) 42%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] h-[340px] w-[760px] -translate-x-1/2 -translate-y-1/2 -rotate-[28deg] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'linear-gradient(148deg, transparent 15%, rgba(66, 127, 247, 0.28) 50%, transparent 85%)',
        }}
      />

      {/* Ambient drifting particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-primary/70"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              boxShadow: '0 0 10px rgba(66, 127, 247, 0.9)',
              animation: `dot-drift ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Concentric rotating orbital hairline rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <svg
          className="h-[520px] w-[520px] animate-spin-slow md:h-[680px] md:w-[680px]"
          viewBox="0 0 680 680"
          fill="none"
        >
          <circle
            cx="340"
            cy="340"
            r="320"
            stroke="url(#ringGrad1)"
            strokeWidth="1"
            strokeDasharray="16 26"
          />
          <circle
            cx="340"
            cy="340"
            r="245"
            stroke="rgba(66,127,247,0.16)"
            strokeWidth="0.8"
          />
          <circle cx="340" cy="20" r="3.5" fill="#427ff7" opacity="0.85" />
          <defs>
            <linearGradient id="ringGrad1" x1="0" y1="0" x2="680" y2="680">
              <stop offset="0%" stopColor="#427ff7" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#f3f5f8" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#245fd4" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
        <svg
          className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow-reverse md:h-[500px] md:w-[500px]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle
            cx="250"
            cy="250"
            r="225"
            stroke="rgba(243,245,248,0.08)"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <circle cx="250" cy="475" r="2.5" fill="#80b3ff" opacity="0.7" />
        </svg>
      </div>

      {/* Monumental watermark backdrop word */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[22vw] font-semibold tracking-tight text-primary/[0.04] lg:text-[17rem]"
      >
        {PROFILE.watermarkWord}
      </span>

      {/* Main Hero Grid */}
      <div className="relative z-20 mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">
          {/* Left floating stat cards */}
          <div className="hidden flex-col gap-5 lg:flex">
            <StatCard stat={PROFILE.heroStats.left[0]} className="animate-float-a" />
            <StatCard stat={PROFILE.heroStats.left[1]} className="animate-float-b" />
          </div>

          {/* Centerpiece Headline */}
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-stats text-[11px] font-medium uppercase tracking-[0.16em] text-ink-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {PROFILE.location}
            </div>

            <h1 className="font-display text-[clamp(2.85rem,5.4vw+0.8rem,5.15rem)] font-normal leading-[1.03] tracking-[-0.025em] text-ink">
              Building{' '}
              <span className="italic text-primary">High-Trust Teams</span>{' '}
              with Strategic Talent<span className="text-primary">.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-2/75 md:text-[17px]">
              HR Manager, Technical Recruiter, and Business Developer combining
              full-cycle hiring, performance systems, and{' '}
              <span className="text-ink">
                Industrial &amp; Organizational Psychology
              </span>{' '}
              to help organizations attract and retain standout talent.
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="accent-glow group inline-flex items-center gap-2.5 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-cta-ink transition-all duration-300 hover:bg-cta-hover hover:scale-[1.02]"
              >
                Email Amna
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-cta transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-primary/50 hover:bg-primary/10"
              >
                Connect on LinkedIn
                <LinkedInIcon className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          {/* Right floating stat cards */}
          <div className="hidden flex-col gap-5 lg:flex">
            <StatCard stat={PROFILE.heroStats.right[0]} className="animate-float-b" />
            <StatCard stat={PROFILE.heroStats.right[1]} className="animate-float-a" />
          </div>
        </div>

        {/* Mobile / tablet compact stat cards */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
          {[...PROFILE.heroStats.left, ...PROFILE.heroStats.right].map((stat) => (
            <StatCard key={stat.id} stat={stat} className="w-full" />
          ))}
        </div>

        {/* Bottom trust strip */}
        <div className="mt-14 flex flex-col items-center justify-center gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:gap-6">
          <div className="flex -space-x-2.5">
            {PROFILE.trustMarks.map((mark) => (
              <span
                key={mark.code}
                title={mark.name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-paper-3 font-stats text-[10px] font-semibold tracking-wider text-ink-2 ring-2 ring-background"
              >
                {mark.code}
              </span>
            ))}
          </div>
          <p className="text-center text-xs text-muted sm:text-left">
            Experience across <span className="text-ink-2">Zenkoders</span>,{' '}
            <span className="text-ink-2">Nixaam LLC</span>,{' '}
            <span className="text-ink-2">Fiverr</span>, and independent technical
            recruiting.
          </p>
        </div>
      </div>
    </section>
  )
}
