import {
  BarChart3,
  Briefcase,
  Calculator,
  Compass,
  GraduationCap,
  HeartHandshake,
  Layers,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react'

const ICON_MAP = {
  briefcase: Briefcase,
  trending: TrendingUp,
  graduation: GraduationCap,
  users: Users,
  shield: ShieldCheck,
  target: Target,
  rocket: Rocket,
  heart: HeartHandshake,
  sparkles: Sparkles,
  calculator: Calculator,
  chart: BarChart3,
  compass: Compass,
  search: Search,
  userCheck: UserCheck,
  layers: Layers,
  barChart: BarChart3,
}

export function DynamicIcon({ name, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[name] || Sparkles
  return <Icon className={className} strokeWidth={1.7} aria-hidden="true" />
}

export function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}
