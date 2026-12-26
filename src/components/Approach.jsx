import { PROFILE } from '../data/profile'
import { DynamicIcon } from './Icons'
import Reveal from './Reveal'

export default function Approach() {
  return (
    <section id="approach" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-stats mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
              Process
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.06] text-ink sm:text-5xl md:text-[3.5rem]">
              A method built for{' '}
              <span className="italic text-primary">people &amp; scale.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm leading-relaxed text-muted md:text-base">
              A repeatable five-stage approach that connects hiring precision with
              long-term employee engagement and operational compliance.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* Connecting hairline beam across desktop nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROFILE.approachSteps.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 80} className="relative flex flex-col">
                <div className="accent-glow relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-paper-3 text-primary transition-transform duration-300 hover:scale-105">
                  <DynamicIcon name={step.icon} className="h-5 w-5" />
                </div>

                <p className="mt-6 font-stats text-[11px] font-semibold tracking-[0.18em] text-primary">
                  {step.step}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-normal text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
