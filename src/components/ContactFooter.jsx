import { useState } from 'react'
import { ArrowRight, Check, Copy } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { LinkedInIcon } from './Icons'
import Reveal from './Reveal'

export default function ContactFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contact" className="relative scroll-mt-20 px-6 pb-28 pt-12 md:px-12 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/18 via-card/75 to-card/45 p-8 md:p-14">
            {/* Soft corner radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-stats mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
                  Let’s Connect
                </p>
                <h2 className="font-display text-3xl font-normal leading-[1.1] text-ink sm:text-4xl md:text-[3rem]">
                  Ready to build a{' '}
                  <span className="italic text-primary">stronger,</span> cohesive
                  team?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-2/75 md:text-base">
                  Open to technical recruiting partnerships, HR leadership roles,
                  freelance engagements, and business development collaborations.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 lg:items-end">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="accent-glow group inline-flex items-center gap-2.5 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-cta-ink transition-all duration-300 hover:bg-cta-hover hover:scale-[1.02]"
                  >
                    Send an Email
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-cta transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="glass inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3.5 text-xs font-medium text-ink transition-all duration-300 hover:border-primary/50 hover:bg-primary/12"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-primary" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-primary" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span className="font-stats">{PROFILE.email}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink-2/80 transition-colors hover:text-primary"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-10 text-center text-xs text-muted">
          © 2026 {PROFILE.name} · {PROFILE.tagline} · {PROFILE.location}
        </p>
      </div>
    </footer>
  )
}
