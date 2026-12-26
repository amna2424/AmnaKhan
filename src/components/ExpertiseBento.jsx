import { ArrowRight } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { DynamicIcon } from './Icons'
import Reveal from './Reveal'

export default function ExpertiseBento({ onExploreAll }) {
  return (
    <section id="expertise" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Split Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-stats mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
              Expertise
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.06] text-ink sm:text-5xl md:text-[3.5rem]">
              Where I drive real <span className="italic text-primary">momentum.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-muted md:text-base">
              Five core pillars spanning technical recruiting, HR leadership,
              performance systems, business development, and workplace culture—with
              full scope available in the capabilities archive.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROFILE.expertisePreview.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 70}
              className={item.wide ? 'md:col-span-2' : ''}
            >
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-card/45 p-7 transition-all duration-500 hover:border-primary/40 hover:bg-paper-3/45 md:p-8">
                {/* Oversized faint display watermark number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 right-5 select-none font-display text-[6.5rem] font-normal leading-none text-primary/[0.06] transition-all duration-500 group-hover:text-primary/[0.11]"
                >
                  {item.index}
                </span>

                <div className="relative z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/18">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-normal leading-snug text-ink md:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1 font-stats text-[11px] font-medium text-primary/90 transition-colors group-hover:border-primary/35 group-hover:bg-primary/12"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          {/* Card 6: CTA to full capabilities page */}
          <Reveal delay={350}>
            <button
              type="button"
              onClick={onExploreAll}
              className="group relative flex h-full min-h-[260px] w-full cursor-pointer flex-col items-start justify-between overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card/60 to-card/30 p-7 text-left transition-all duration-500 hover:border-primary/65 hover:from-primary/22 md:p-8"
            >
              <div>
                <p className="font-stats text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                  Full Scope · 08 Areas
                </p>
                <h3 className="mt-4 font-display text-2xl font-normal leading-snug text-ink md:text-[1.85rem]">
                  Explore all <span className="italic text-primary">capabilities</span> &amp; HR workflows.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2/75">
                  Including payroll operations, HR analytics, onboarding, and
                  cross-functional marketing team oversight.
                </p>
              </div>

              <span className="mt-7 inline-flex items-center gap-2 font-stats text-xs font-semibold uppercase tracking-[0.14em] text-primary transition-transform duration-300 group-hover:translate-x-1">
                View full catalog
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
