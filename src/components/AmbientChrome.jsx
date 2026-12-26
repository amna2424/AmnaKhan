import { useEffect, useState } from 'react'
import { ArrowLeft, Mail } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { LinkedInIcon } from './Icons'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Approach', href: '#approach' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
]

export function CursorSpotlight() {
  useEffect(() => {
    const handleMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="cursor-spotlight pointer-events-none fixed inset-0 z-10 mix-blend-screen transition-opacity duration-300"
    />
  )
}

export function TopHeader({ isCapabilities, onNavigateHome }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || isCapabilities
          ? 'border-b border-ink/10 bg-background/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-12">
        <a
          href="#top"
          onClick={(e) => {
            if (isCapabilities) {
              e.preventDefault()
              onNavigateHome()
            }
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 font-display text-lg italic text-primary transition-all duration-300 group-hover:border-primary/70 group-hover:bg-primary/20">
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-ink">
              {PROFILE.name}
            </span>
            <span className="font-stats text-[11px] tracking-wide text-muted">
              {PROFILE.tagline}
            </span>
          </span>
        </a>

        {isCapabilities ? (
          <button
            type="button"
            onClick={onNavigateHome}
            className="glass inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink transition-all duration-300 hover:border-primary/50 hover:bg-primary/10"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-primary" />
            Back to home
          </button>
        ) : (
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-ink/10 bg-card/55 px-2 py-1.5 backdrop-blur-md md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-2/80 transition-colors duration-200 hover:bg-primary/12 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

export function FloatingChrome() {
  return (
    <>
      {/* Subtle fixed left social rail — wide screens only to guarantee zero overlap */}
      <aside
        aria-label="Quick social links"
        className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 2xl:flex"
      >
        <span className="h-12 w-px bg-gradient-to-b from-transparent to-ink/20" />
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted transition-all duration-300 hover:border-primary/60 hover:bg-primary/15 hover:text-primary"
        >
          <LinkedInIcon className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Send email"
          className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted transition-all duration-300 hover:border-primary/60 hover:bg-primary/15 hover:text-primary"
        >
          <Mail className="h-4 w-4" />
        </a>
        <span className="h-12 w-px bg-gradient-to-t from-transparent to-ink/20" />
      </aside>

      {/* Fixed bottom corner pills matching reference pattern */}
      <a
        href="#contact"
        className="glass fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-ink transition-all duration-300 hover:border-primary/50 hover:bg-paper-3/90 md:bottom-6 md:left-6"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
        Let’s Connect
      </a>

      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="glass fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-ink transition-all duration-300 hover:border-primary/50 hover:bg-paper-3/90 md:bottom-6 md:right-6"
      >
        <LinkedInIcon className="h-3.5 w-3.5 text-primary" />
        LinkedIn Profile
      </a>
    </>
  )
}
