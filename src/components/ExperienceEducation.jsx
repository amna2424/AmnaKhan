import { useState } from 'react'
import { ChevronDown, GraduationCap, MapPin } from 'lucide-react'
import { PROFILE } from '../data/profile'
import Reveal from './Reveal'

export default function ExperienceEducation() {
  const [openId, setOpenId] = useState('zenkoders')

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <>
      {/* Stylized Organizations Wordmark Band */}
      <section aria-label="Organizations and academic affiliation" className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-normal text-ink sm:text-4xl">
              Organizations &amp; platforms I’ve{' '}
              <span className="italic text-primary">contributed to.</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 border-y border-ink/10 py-9 md:gap-x-16">
              {PROFILE.organizations.map((org) => (
                <span
                  key={org.name}
                  className={`select-none text-lg text-ink/45 transition-colors duration-300 hover:text-ink/85 md:text-xl ${org.style}`}
                >
                  {org.name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experience Timeline Accordion */}
      <section id="experience" className="relative scroll-mt-20 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="font-stats mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
                Career Journey
              </p>
              <h2 className="font-display text-4xl font-normal leading-[1.06] text-ink sm:text-5xl md:text-[3.5rem]">
                Experience built on{' '}
                <span className="italic text-primary">ownership.</span>
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
              <p className="text-sm leading-relaxed text-muted md:text-base">
                From HR Intern to HR Manager &amp; Business Developer—and now an
                independent Technical Recruiter partnering directly with growing teams.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 space-y-4">
            {PROFILE.experience.map((org, idx) => {
              const isOpen = openId === org.id
              return (
                <Reveal key={org.id} delay={idx * 60}>
                  <article
                    className={`overflow-hidden rounded-3xl border transition-all duration-400 ${
                      isOpen
                        ? 'border-primary/40 bg-paper-3/45'
                        : 'border-ink/10 bg-card/45 hover:border-ink/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(org.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-6 text-left md:px-8 md:py-7"
                    >
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
                        <h3 className="font-display text-2xl font-normal text-ink md:text-[1.85rem]">
                          {org.company}
                        </h3>
                        <span className="inline-flex w-fit items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-0.5 font-stats text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                          {org.badge}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="hidden text-right sm:block">
                          <p className="font-stats text-xs font-medium text-ink-2">
                            {org.periodSummary}
                          </p>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted">
                            <MapPin className="h-3 w-3" />
                            {org.location}
                          </p>
                        </div>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink-2 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 border-primary/40 text-primary' : ''
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </div>
                    </button>

                    <div
                      className={`grid transition-all duration-400 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-8 border-t border-ink/10 px-6 pb-8 pt-6 md:px-8">
                          <p className="text-xs text-muted sm:hidden">
                            {org.periodSummary} · {org.location}
                          </p>
                          {org.roles.map((role) => (
                            <div
                              key={role.title}
                              className="relative pl-5 before:absolute before:bottom-1 before:left-0 before:top-1.5 before:w-px before:bg-gradient-to-b before:from-primary before:to-primary/15"
                            >
                              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                                <h4 className="font-body text-base font-semibold text-ink md:text-lg">
                                  {role.title}
                                </h4>
                                <span className="font-stats text-xs text-primary">
                                  {role.dates}
                                </span>
                              </div>
                              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-2/75">
                                {role.summary}
                              </p>
                              {role.bullets.length > 0 && (
                                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
                                  {role.bullets.map((b, bIdx) => (
                                    <li
                                      key={bIdx}
                                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80"
                                      />
                                      <span>{b}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="relative scroll-mt-20 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Reveal>
            <p className="font-stats mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
              Education
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.06] text-ink sm:text-5xl">
              Academic <span className="italic text-primary">foundation.</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROFILE.education.map((edu, idx) => (
              <Reveal key={edu.institution} delay={idx * 100}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-ink/10 bg-card/45 p-7 transition-all duration-400 hover:border-primary/40 hover:bg-paper-3/45 md:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                        <GraduationCap className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <span className="rounded-full border border-ink/10 bg-background/60 px-3 py-1 font-stats text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                        {edu.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-normal text-ink md:text-3xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-primary md:text-base">
                      {edu.degree}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {edu.detail}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-ink/10 pt-4 font-stats text-xs tracking-wide text-ink-2/70">
                    {edu.dates}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
