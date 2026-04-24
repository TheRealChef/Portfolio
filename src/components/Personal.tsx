import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'

const INTERESTS = [
  { label: 'Gaming', icon: <GamepadIcon /> },
  { label: 'Photography', icon: <CameraIcon /> },
  { label: 'Music', icon: <MusicIcon /> },
  { label: 'Graphic Design', icon: <PenIcon /> },
]

export default function Personal() {
  return (
    <section id="personal" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Personal"
          title="Beyond the code"
          description="The commitments and passions that shape who I am outside of work."
        />

        {/* Featured cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">

          {/* Firefighter — hero card */}
          <FadeIn direction="left">
            <div className="relative bg-zinc-900 border border-amber-500/20 rounded-2xl p-7 overflow-hidden h-full group hover:border-amber-500/40 transition-colors">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 bg-amber-500 pointer-events-none" />

              <div className="relative">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <FlameIcon />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium">
                    10+ years of service
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-100 mb-1">Volunteer Firefighter</h3>
                <p className="text-amber-400 text-sm font-medium mb-4">Officially active since 2014</p>

                <p className="text-zinc-400 leading-relaxed mb-6">
                  My connection to firefighting started long before 2014 — I joined the{' '}
                  <span className="text-zinc-300">junior firefighting programme at age 6</span> and
                  never left. Over the years I've progressed through the ranks, earned multiple{' '}
                  <span className="text-zinc-300">accolades and titles</span>, and built a deep sense
                  of discipline and teamwork that carries directly into how I approach my professional work.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Stat value="Since age 6" label="Junior programme" color="amber" />
                  <Stat value="2014" label="Official volunteer" color="amber" />
                  <Stat value="Multiple" label="Accolades & titles" color="amber" />
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Soccer */}
          <FadeIn direction="right">
            <div className="relative bg-zinc-900 border border-emerald-500/20 rounded-2xl p-7 overflow-hidden h-full group hover:border-emerald-500/40 transition-colors">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 bg-emerald-500 pointer-events-none" />

              <div className="relative">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <SoccerIcon />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                    20+ years
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-100 mb-1">Football</h3>
                <p className="text-emerald-400 text-sm font-medium mb-4">Playing since age 6</p>

                <p className="text-zinc-400 leading-relaxed mb-6">
                  Football has been a constant in my life since childhood. Two decades on the
                  pitch have taught me more about{' '}
                  <span className="text-zinc-300">teamwork, communication under pressure,</span> and
                  reading a situation quickly than any classroom could — skills I lean on every day as a developer.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Stat value="Since age 6" label="Lifelong player" color="emerald" />
                  <Stat value="20+" label="Years on the pitch" color="emerald" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Interests row */}
        <FadeIn delay={0.15}>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <p className="text-zinc-500 text-sm font-medium mb-5 uppercase tracking-wider">Other interests</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {INTERESTS.map(({ label, icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-3 p-4 rounded-xl bg-zinc-800/50 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all duration-150 group"
                >
                  <span className="text-indigo-400 group-hover:scale-110 transition-transform duration-150">
                    {icon}
                  </span>
                  <span className="text-zinc-300 text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function Stat({ value, label, color }: { value: string; label: string; color: 'amber' | 'emerald' }) {
  const cls = color === 'amber'
    ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
    : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
  return (
    <div className={`px-3 py-2 rounded-lg border ${cls}`}>
      <div className="text-sm font-semibold">{value}</div>
      <div className="text-xs opacity-70">{label}</div>
    </div>
  )
}

function FlameIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  )
}

function SoccerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  )
}

function GamepadIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="12" x2="10" y2="12" /><line x1="8" y1="10" x2="8" y2="14" />
      <line x1="15" y1="13" x2="15.01" y2="13" /><line x1="18" y1="11" x2="18.01" y2="11" />
      <rect x="2" y="6" width="20" height="12" rx="2" />
    </svg>
  )
}

function CameraIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  )
}

function MusicIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
    </svg>
  )
}

function PenIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" />
    </svg>
  )
}
