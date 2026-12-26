import { PROFILE } from '../data/profile'
import Reveal from './Reveal'

export default function ImpactMetrics() {
  return (
    <section id="impact" className="relative py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-background/70 backdrop-blur-md">
            <div className="grid grid-cols-2 divide-y divide-ink/10 md:grid-cols-4 md:divide-x md:divide-y-0">
              {PROFILE.impactMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col items-center justify-center px-6 py-10 text-center transition-colors duration-300 hover:bg-primary/[0.04] md:py-12 ${
                    idx % 2 === 1 ? 'border-l border-ink/10 md:border-l-0' : ''
                  }`}
                >
                  <p className="font-display text-[3.1rem] font-normal leading-none tracking-tight text-ink sm:text-[3.75rem] md:text-[4.25rem]">
                    {metric.value}
                  </p>
                  <p className="mt-3 font-stats text-xs font-medium uppercase tracking-[0.14em] text-muted">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
