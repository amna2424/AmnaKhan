import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { DynamicIcon, LinkedInIcon } from './Icons'
import Reveal from './Reveal'

export default function CapabilitiesPage({ onNavigateHome }) {
  return (
    <main className="relative overflow-hidden pb-28 pt-28 md:pb-32 md:pt-36">
      {/* Top radial blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0, 62, 182, 0.45) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="font-stats mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
            Full Capabilities · 08 Areas
          </p>
          <h1 className="font-display text-4xl font-normal leading-[1.05] text-ink sm:text-5xl md:text-6xl">
            Every capability I bring to{' '}
            <span className="italic text-primary">your team.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-2/75 md:text-lg">
            A complete breakdown of the HR leadership, technical recruiting,
            business development, and organizational psychology disciplines built
            across Zenkoders, Nixaam LLC, Fiverr, and independent consulting.
          </p>
        </div>

        {/* 2-Column Detailed Capability Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROFILE.fullCapabilities.map((cap, idx) => (
            <Reveal key={cap.index} delay={(idx % 2) * 80}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-card/50 p-7 transition-all duration-400 hover:border-primary/40 hover:bg-paper-3/45 md:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 right-5 select-none font-display text-[6rem] leading-none text-primary/[0.06] transition-colors group-hover:text-primary/[0.11]"
                >
                  {cap.index}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                      <DynamicIcon name={cap.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-stats text-xs font-semibold tracking-[0.16em] text-primary/70">
                      {cap.index}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-normal text-ink md:text-[1.8rem]">
                    {cap.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {cap.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {cap.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-2/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap gap-2 pt-2">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1 font-stats text-[11px] font-medium text-primary/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <Reveal delay={100}>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card/70 to-card/35 p-8 md:flex-row md:items-center md:p-12">
            <div>
              <h2 className="font-display text-3xl font-normal text-ink md:text-4xl">
                Ready to collaborate on your next{' '}
                <span className="italic text-primary">hire?</span>
              </h2>
              <p className="mt-2 text-sm text-ink-2/75">
                Reach out directly via email or connect on LinkedIn.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="accent-glow inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-semibold text-cta-ink transition-all hover:bg-cta-hover"
              >
                Email Amna
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-ink transition-all hover:border-primary/50 hover:bg-primary/10"
              >
                <LinkedInIcon className="h-4 w-4 text-primary" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={onNavigateHome}
                className="cursor-pointer rounded-full px-4 py-3 text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                Back to overview
              </button>
            </div>
          </div>
        </Reveal>

        <p className="mt-10 text-center text-xs text-muted">
          © 2026 {PROFILE.name} · {PROFILE.tagline} · {PROFILE.location}
        </p>
      </div>
    </main>
  )
}
