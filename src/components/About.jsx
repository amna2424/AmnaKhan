import { PROFILE } from '../data/profile'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-stats mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
              About Me
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.06] text-ink sm:text-5xl md:text-[3.5rem]">
              {PROFILE.about.headingStart}{' '}
              <span className="italic text-primary">
                {PROFILE.about.headingItalic}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-ink-2/80 md:text-[17px]">
              {PROFILE.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-ink/10 pt-8 sm:grid-cols-2">
              {PROFILE.about.highlights.map((item) => (
                <div key={item.label}>
                  <p className="font-stats text-xs font-medium tracking-wide text-primary">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
