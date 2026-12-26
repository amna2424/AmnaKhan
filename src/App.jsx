import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BookOpen, BriefcaseBusiness, Building2, Check, ChevronLeft, ChevronRight, Compass, CreditCard, Cpu, FileText, GraduationCap, Handshake, HeartHandshake, Layers3, Mail, MessageCircle, Search, Settings, ShieldCheck, UserRound, UsersRound } from 'lucide-react'
import { PROFILE } from './data/profile'

const services = [
  { icon: Cpu, number: '01', title: 'Technical recruitment', text: 'End-to-end hiring for technology companies, software houses, startups, and growing teams.', tags: ['Technical sourcing', 'Screening & shortlisting', 'Interview coordination', 'Offer management'] },
  { icon: Compass, number: '02', title: 'Talent acquisition strategy', text: 'A considered approach to attracting, identifying, and securing talent aligned with business needs.', tags: ['Talent mapping', 'Hiring plans', 'Candidate pipelines', 'Employer branding'] },
  { icon: UsersRound, number: '03', title: 'End-to-end HR management', text: 'People operations and employee support across the full employment lifecycle.', tags: ['HR operations', 'Payroll administration', 'Policies & handbooks', 'Engagement & performance'] },
  { icon: Layers3, number: '04', title: 'Recruitment process management', text: 'Structured hiring workflows designed to improve candidate quality and keep stakeholders aligned.', tags: ['CV evaluation', 'Candidate assessment', 'Interview scheduling', 'Recruitment reporting'] },
]

const roleGroups = [
  { title: 'Technology & engineering', tone: 'blue', summary: 'Engineering talent across software, quality, infrastructure, and emerging AI teams.', roles: ['Software Engineers', 'Full-Stack Developers', 'Frontend & Backend Engineers', 'AI & Machine Learning Engineers', 'QA Engineers', 'DevOps Engineers', 'Mobile Application Developers'] },
  { title: 'Product & creative', tone: 'cyan', summary: 'Product thinkers and designers shaping useful, intuitive digital experiences.', roles: ['Product Designers', 'UI/UX Designers', 'Product Managers'] },
  { title: 'Sales & business development', tone: 'violet', summary: 'Commercial talent that builds relationships, develops pipelines, and supports growth.', roles: ['Business Development Executives', 'Business Development Managers', 'Sales Professionals', 'Lead Generation Specialists', 'Business Development Representatives'] },
  { title: 'Leadership & specialist', tone: 'amber', summary: 'Experienced leaders and specialists guiding delivery, teams, and people functions.', roles: ['Technical Leads', 'Engineering Managers', 'Project Managers', 'Executives', 'HR & Recruitment Professionals'] },
]

const stages = [
  ['01', 'Understand the brief', 'Align on business objectives, role requirements, competencies, and hiring manager expectations.'],
  ['02', 'Map the talent market', 'Use LinkedIn, professional networks, job platforms, targeted search, and proactive talent mapping.'],
  ['03', 'Screen with care', 'Review experience, skills, communication, salary expectations, availability, and role alignment.'],
  ['04', 'Coordinate interviews', 'Shortlist candidates, manage scheduling and communication, and gather timely feedback.'],
  ['05', 'Select & make an offer', 'Support final evaluation, offer coordination, negotiation, follow-up, and candidate engagement.'],
  ['06', 'Hire & onboard', 'Coordinate acceptance, documentation, joining formalities, and a thoughtful onboarding experience.'],
]
const stageIcons = [BriefcaseBusiness, Search, Check, UsersRound, Handshake, ArrowRight]

const hrSkills = [
  { icon: Settings, title: 'HR strategy & operations', description: 'Align people priorities, policies, and daily operations with business goals.' },
  { icon: UserRound, title: 'Employee lifecycle management', description: 'Support employees from joining through development, transition, and exit.' },
  { icon: CreditCard, title: 'Payroll & compensation administration', description: 'Keep payroll, compensation records, and employee changes accurate and timely.' },
  { icon: Check, title: 'HR policies & procedures', description: 'Create clear workplace guidance that supports employees and managers.' },
  { icon: BookOpen, title: 'Employee handbook development', description: 'Document expectations and processes in an accessible employee handbook.' },
  { icon: MessageCircle, title: 'Employee relations & conflict resolution', description: 'Address workplace concerns with fairness, discretion, and clear communication.' },
  { icon: BarChart3, title: 'Performance management', description: 'Support meaningful goals, regular feedback, and fair performance reviews.' },
  { icon: GraduationCap, title: 'Learning & development', description: 'Coordinate learning that builds skills and strengthens team capability.' },
  { icon: HeartHandshake, title: 'Employee engagement', description: 'Encourage connection, communication, and participation across the employee experience.' },
  { icon: UsersRound, title: 'Workforce planning', description: 'Align current and future staffing needs with team priorities.' },
  { icon: ShieldCheck, title: 'HR documentation & compliance', description: 'Maintain accurate employee records and compliant HR documentation.' },
  { icon: Building2, title: 'Organizational support', description: 'Provide practical people support that helps teams operate and grow.' },
].map((item) => ({ ...item, slug: item.title.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]+/g, '-') }))
const heroFocusAreas = ['Technical recruitment', 'AI Talent Sourcing', 'Smarter Hiring with AI', 'AI Tools, Boolean Search & Talent Pipelines', 'Talent Acquisition']
const CALENDLY_URL = 'https://calendly.com/amnahameedkhan4/30min'

function openCalendly() {
  try {
    if (window.Calendly?.initPopupWidget) {
      const result = window.Calendly.initPopupWidget({ url: CALENDLY_URL })
      if (result !== false) return
    }
  } catch {
    // If the widget fails, fall back to Calendly in a new tab.
  }
  window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer')
}

const reasons = [
  { icon: Cpu, title: 'Technical talent fluency', text: 'I know where to look and what to listen for across engineering, AI, product, and business roles.' },
  { icon: Search, title: 'A clear hiring process', text: 'A focused path from role brief to offer keeps decisions moving.' },
  { icon: HeartHandshake, title: 'People-first, business-aware', text: 'Practical HR experience keeps hiring connected to team needs and employee growth.' },
  { icon: Check, title: 'Thoughtful candidate fit', text: 'Skills, motivation, communication, and role alignment all matter.' },
  { icon: Handshake, title: 'A flexible partner', text: 'Hands-on sourcing and hiring support shaped around your next priority.' },
]

function useReveal(viewKey) {
  useEffect(() => {
    const elements = [...document.querySelectorAll('.reveal')]
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }
    const revealIfVisible = () => elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) el.classList.add('is-visible')
    })
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.05, rootMargin: '0px 0px -6% 0px' })
    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', revealIfVisible, { passive: true })
    window.addEventListener('resize', revealIfVisible)
    requestAnimationFrame(revealIfVisible)
    return () => { observer.disconnect(); window.removeEventListener('scroll', revealIfVisible); window.removeEventListener('resize', revealIfVisible) }
  }, [viewKey])
}

function Eyebrow({ children }) { return <p className="eyebrow">{children}</p> }

function SectionIntro({ index, label, title, copy }) {
  return <div className="section-intro reveal"><div><Eyebrow index={index}>{label}</Eyebrow><h2>{title}</h2></div>{copy && <p className="section-copy">{copy}</p>}</div>
}

function CountUp({ to, suffix = '+' }) {
  const [count, setCount] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? to : 0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let value = 0
    const timer = window.setInterval(() => {
      value = Math.min(to, value + Math.max(1, Math.ceil(to / 24)))
      setCount(value)
      if (value >= to) window.clearInterval(timer)
    }, 42)
    return () => window.clearInterval(timer)
  }, [to])
  return <>{count.toLocaleString()}{suffix}</>
}

function App() {
  const [roleIndex, setRoleIndex] = useState(0)
  useReveal(String(roleIndex))
  const goRole = (direction) => setRoleIndex((current) => (current + direction + roleGroups.length) % roleGroups.length)
  const allRoles = roleGroups.flatMap((group) => group.roles.map((role) => ({ role, category: group.title })))

  return <>
    <main>
    <a className="floating-availability" href="#contact" aria-label="Let's talk — go to contact"><span className="availability-light" /><BriefcaseBusiness size={17} /><span className="availability-cta-label">Let’s talk</span></a>
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <svg className="hero-network" viewBox="0 0 1200 675" preserveAspectRatio="none" aria-hidden="true">
        <g className="network-lines">
          <path d="M60 230 150 170 250 205 335 140 430 180 525 120 620 165 715 105 815 150 900 95 1010 145 1130 90" />
          <path d="M150 170 175 315 270 370 250 205M335 140 360 285 465 330 430 180M525 120 550 270 650 315 620 165M715 105 735 260 830 300 815 150M900 95 925 250 1025 285 1010 145" />
          <path d="M70 475 175 430 270 485 360 435 465 485 550 435 650 485 735 430 830 480 925 430 1025 475 1130 420" />
          <path d="M175 315 175 430M270 370 270 485M360 285 360 435M465 330 465 485M550 270 550 435M650 315 650 485M735 260 735 430M830 300 830 480M925 250 925 430M1025 285 1025 475" />
          <path d="M70 475 150 600 250 555 345 635 445 575 545 655 650 590 750 665 850 600 950 665 1050 590 1130 650" />
          <path d="M175 430 150 600M270 485 250 555M360 435 345 635M465 485 445 575M550 435 545 655M650 485 650 590M735 430 750 665M830 480 850 600M925 430 950 665M1025 475 1050 590" />
        </g>
        <g className="network-points">
          <circle cx="60" cy="230" r="3"/><circle cx="150" cy="170" r="4"/><circle cx="250" cy="205" r="3"/><circle cx="335" cy="140" r="4"/><circle cx="430" cy="180" r="3"/><circle cx="525" cy="120" r="4"/><circle cx="620" cy="165" r="3"/><circle cx="715" cy="105" r="4"/><circle cx="815" cy="150" r="3"/><circle cx="900" cy="95" r="4"/><circle cx="1010" cy="145" r="3"/><circle cx="1130" cy="90" r="4"/>
          <circle cx="175" cy="315" r="4"/><circle cx="270" cy="370" r="3"/><circle cx="360" cy="285" r="4"/><circle cx="465" cy="330" r="3"/><circle cx="550" cy="270" r="4"/><circle cx="650" cy="315" r="3"/><circle cx="735" cy="260" r="4"/><circle cx="830" cy="300" r="3"/><circle cx="925" cy="250" r="4"/><circle cx="1025" cy="285" r="3"/>
          <circle cx="70" cy="475" r="4"/><circle cx="175" cy="430" r="3"/><circle cx="270" cy="485" r="4"/><circle cx="360" cy="435" r="3"/><circle cx="465" cy="485" r="4"/><circle cx="550" cy="435" r="3"/><circle cx="650" cy="485" r="4"/><circle cx="735" cy="430" r="3"/><circle cx="830" cy="480" r="4"/><circle cx="925" cy="430" r="3"/><circle cx="1025" cy="475" r="4"/><circle cx="1130" cy="420" r="3"/>
          <circle cx="150" cy="600" r="3"/><circle cx="250" cy="555" r="4"/><circle cx="345" cy="635" r="3"/><circle cx="445" cy="575" r="4"/><circle cx="545" cy="655" r="3"/><circle cx="650" cy="590" r="4"/><circle cx="750" cy="665" r="3"/><circle cx="850" cy="600" r="4"/><circle cx="950" cy="665" r="3"/><circle cx="1050" cy="590" r="4"/><circle cx="1130" cy="650" r="3"/>
        </g>
      </svg>
      <div className="hero-identity"><p className="hero-name">{PROFILE.name}</p><p className="hero-kicker">Technical Recruitment Partner</p></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title"><span className="hero-title-line">Linking <span className="hero-highlight">bright minds</span></span><span className="hero-title-line">with <span className="hero-highlight">growing companies</span></span></h1>
          <p className="hero-description hero-enter-copy">Matching exceptional talent with evolving businesses, using AI-powered tools, advanced Boolean search and purposeful technical hiring to support company goals, strengthen teams and drive sustainable growth.</p>
          <div className="hero-actions hero-enter-actions">
            <button className="button button-primary" type="button" onClick={openCalendly}>Book your discovery call <ArrowUpRight size={16} /></button>
            <a className="button button-quiet" href={PROFILE.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-results" aria-label="Recruitment results and LinkedIn audience">
            <div className="result-item reveal" style={{ '--delay': '0ms' }}><strong><CountUp to={100} /></strong><span>SUCCESSFUL ROLES CLOSED</span></div>
            <div className="result-item reveal" style={{ '--delay': '70ms' }}><strong><CountUp to={90} /></strong><span>SUCCESSFUL HIRES &amp; ONBOARDINGS</span></div>
            <div className="result-item reveal" style={{ '--delay': '140ms' }}><strong><CountUp to={40} suffix="K+" /></strong><span>LINKEDIN FOLLOWERS</span></div>
            <div className="result-item reveal" style={{ '--delay': '210ms' }}><strong><CountUp to={17} suffix="K+" /></strong><span>LINKEDIN CONNECTIONS</span></div>
            <div className="result-item"><strong><CountUp to={95} suffix="%" /></strong><span>RETENTION RATE</span></div>
            <div className="result-item result-available"><strong><i />Available</strong><span>FOR RECRUITMENT PARTNERSHIPS</span></div>
          </div>
          <div className="hero-trust" aria-label="Professional collaborations">
            <div className="trust-marks"><span title="Zenkoders">ZK</span><span title="Nixaam LLC">NX</span><span title="Fiverr">F</span></div>
            <p>Trusted experience with <strong>Zenkoders, Nixaam LLC, Fiverr clients</strong>, and <strong>Independent Recruitment</strong>.</p>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={14} /></a>
        </div>
      </div>
      <div className="hero-foot" aria-label="Recruitment focus areas"><div className="hero-foot-track"><div className="hero-foot-group">{heroFocusAreas.map((item, index) => <span className="hero-focus-item" key={item}>{item}{index < heroFocusAreas.length - 1 && <i className="hero-foot-line" />}</span>)}</div></div></div>
    </section>

    <section className="intro-section" id="about"><div className="wrap intro-layout"><div className="intro-heading reveal"><Eyebrow index="01">A little about my approach</Eyebrow><h2>Great hires.<br /><em>Stronger business.</em></h2></div><div className="intro-copy reveal"><span className="intro-quote-mark">&ldquo;</span><p>I am an HR professional, tech headhunter and Talent Acquisition Specialist with expertise spanning technical recruitment and the wider HR function. Advanced Boolean search, AI-powered sourcing tools and proactive headhunting combine to uncover exceptional technology talent, including passive candidates who rarely apply through conventional channels.</p><p>The hiring style is people-first and purposeful: listening closely to business goals, assessing capability with rigour, communicating openly and respecting everyone's time. Technology accelerates the search, while human judgement guides each decision, from the first conversation to the first day.</p><p>A thorough grounding in employee lifecycle management, payroll, policy, engagement and performance ensures that every appointment supports organisational ambitions and enduring success.</p><div className="intro-signature"><span>AMNA KHAN</span><i /> <span>TECHNICAL RECRUITMENT PARTNER</span></div></div></div></section>

    <section className="section services" id="services"><div className="wrap"><SectionIntro index="02" label="What I do" title={<>Talent, people,<br /><em>Business momentum.</em></>} copy="Recruitment and HR support that meets organizations where they are and helps them build for what comes next." />
      <div className="service-grid">{services.map(({ icon: Icon, number, title, text, tags }) => <article className="service-card reveal" key={number}><div className="card-top"><span className="card-number">{number}</span><span className="icon-frame"><Icon size={18} strokeWidth={1.6} /></span></div><h3>{title}</h3><p>{text}</p><div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="card-arrow"><ArrowUpRight size={16} /></span></article>)}</div>
    </div></section>

    <section className="section roles-section" id="roles"><div className="wrap"><SectionIntro index="03" label="Hiring experience" title={<>Roles I’ve helped<br /><em>bring on board.</em></>} copy="A range of technical, product, commercial, and specialist positions across evolving teams." />
      <div className="role-carousel role-gallery reveal">
        <nav className="role-tabs" aria-label="Position categories">{roleGroups.map((group, i) => <button key={group.title} className={`role-tab ${i === roleIndex ? 'is-active' : ''}`} onClick={() => setRoleIndex(i)} aria-pressed={i === roleIndex}><span>{group.title}</span><i /></button>)}</nav>
        <div className="role-gallery-heading" key={`heading-${roleIndex}`}><div><span className="role-gallery-kicker">POSITIONS RECRUITED</span><h3>{roleGroups[roleIndex].title}</h3><p>{roleGroups[roleIndex].summary}</p></div><div className="role-gallery-arrows"><button onClick={() => goRole(-1)} aria-label="Previous role category"><ChevronLeft size={18} /></button><button onClick={() => goRole(1)} aria-label="Next role category"><ChevronRight size={18} /></button></div></div>
        <div className="position-card-grid" key={`positions-${roleIndex}`} aria-live="polite">{roleGroups[roleIndex].roles.map((role, i) => <article className="position-card reveal" key={role} style={{ '--delay': `${i * 55}ms` }}><span>{roleGroups[roleIndex].title}</span><h4>{role}</h4></article>)}</div>
        <div className="role-gallery-footer"><span>Choose a discipline to explore more positions</span><div className="role-dots">{roleGroups.map((group, i) => <button key={group.title} aria-label={`Show ${group.title}`} aria-current={i === roleIndex} onClick={() => setRoleIndex(i)} />)}</div></div>
      </div>
      <div className="position-ribbon role-position-ribbon" aria-label="All positions recruited for"><div className="position-track">{[...allRoles, ...allRoles].map(({ role, category }, i) => <span className="position-chip" key={`${role}-${i}`}><i />{role}<small>{category}</small></span>)}</div></div>
    </div></section>

    <section className="section method-section" id="method"><div className="wrap"><div className="method-intro"><div><Eyebrow>How I hire</Eyebrow><h2>A clear path from brief<br />to <em>first day.</em></h2></div><p className="section-copy">A six-stage recruitment journey, with consistent communication from the initial conversation through onboarding.</p></div>
      <div className="method-grid">{stages.map(([n, title, text], i) => { const Icon = stageIcons[i]; return <article className="stage reveal" key={n} style={{ '--delay': `${i * 65}ms` }}><div className="method-marker"><span>{n}</span><Icon size={17} strokeWidth={1.8} /></div><h3>{title}</h3><p>{text}</p></article> })}</div>
    </div></section>

    <section className="section hr-section" id="hr"><div className="wrap hr-layout"><div className="hr-heading reveal"><Eyebrow index="06">Beyond recruitment</Eyebrow><h2>People management.<br /><em>Business alignment.</em><br />Organizational growth.</h2><p>Recruitment is one part of a larger people picture. My HR background helps me support the systems, relationships, and day-to-day experiences that keep teams moving.</p><a href="#contact" className="text-link">Discuss your people needs <ArrowRight size={15} /></a></div><div className="skill-grid">{hrSkills.map((skill, i) => { const Icon = skill.icon; return <article className="skill-item reveal" key={skill.slug} style={{ '--delay': `${(i % 4) * 45}ms` }}><div className="skill-icon-wrap" aria-hidden="true"><Icon size={17} strokeWidth={1.8} /></div><strong>{skill.title}</strong></article> })}</div></div></section>

    <section className="section reasons-section" id="why"><div className="wrap"><SectionIntro index="07" label="Why work with me" title={<>Good hiring is a<br /><em>Business advantage.</em></>} copy="Technical insight, thoughtful decisions, and practical HR experience—focused on the team you need next." />
      <div className="reason-grid">{reasons.map(({ icon: Icon, title, text }, i) => <article className="reason-card reveal" key={title} style={{ '--delay': `${i * 70}ms` }}><span className="reason-icon"><Icon size={17} /></span><span className="reason-index">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <a className="why-cta" href="#contact">Let’s talk about your next hire <ArrowUpRight size={16} /></a>
    </div></section>

    <section className="contact-section" id="contact"><div className="contact-glow" aria-hidden="true" /><div className="wrap contact-inner reveal"><div className="contact-copy"><Eyebrow index="08">Let’s build stronger teams</Eyebrow><h2>Looking to build<br />your next <em>great team?</em></h2></div><div className="contact-cta-side"><button className="contact-main-cta" type="button" onClick={openCalendly}>Book your discovery call <ArrowUpRight size={19} /></button><p>Scaling a tech team or searching for specialist talent? Let’s talk.</p><div className="contact-inline-links"><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={14} /></a><a href={`mailto:${PROFILE.email}`} aria-label={`Email ${PROFILE.email}`}>{PROFILE.email}</a></div></div></div></section>
    </main>
    <footer className="site-footer" aria-label="Portfolio footer"><div className="wrap site-footer-inner"><div className="site-footer-brand"><strong>{PROFILE.name}</strong><span>Technical Recruitment Partner</span></div><span className="site-footer-location">Karachi, Pakistan</span><span className="site-footer-copyright">Copyright 2026 · {PROFILE.name}</span><a className="site-footer-top" href="#top">Back to top <ArrowUpRight size={14} /></a></div></footer>
  </>
}

export default App

