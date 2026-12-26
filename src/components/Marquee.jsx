import { PROFILE } from '../data/profile'

export default function Marquee() {
  const track = [...PROFILE.marqueeItems, ...PROFILE.marqueeItems]

  return (
    <section
      aria-label="Core disciplines"
      className="marquee-wrapper relative overflow-hidden border-y border-ink/10 bg-card/35 py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
      />

      <div className="animate-marquee flex items-center gap-8">
        {track.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-stats text-xs font-medium uppercase tracking-[0.18em] text-ink-2/75 transition-colors hover:text-ink">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-primary/70" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  )
}
