import { useState } from 'react'
import { skills } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

const LEVEL_COLOR: Record<string, string> = {
  Advanced: '#6366f1',
  Intermediate: '#8b5cf6',
  Familiar: '#a78bfa',
  Beginner: '#c4b5fd',
}

const LEVEL_BG: Record<string, string> = {
  Advanced: 'rgba(99,102,241,0.12)',
  Intermediate: 'rgba(139,92,246,0.1)',
  Familiar: 'rgba(167,139,250,0.08)',
  Beginner: 'rgba(196,181,253,0.07)',
}

function SkillBadge({ name, level }: { name: string; level: string }) {
  return (
    <div
      className="rounded-xl px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 cursor-default group"
      style={{
        background: LEVEL_BG[level] ?? 'rgba(99,102,241,0.08)',
        border: `1px solid ${LEVEL_COLOR[level] ?? '#6366f1'}22`,
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
    >
      <span className="text-sm font-medium" style={{ color: '#dde5f0' }}>{name}</span>
      <span
        className="text-xs font-mono px-2 py-0.5 rounded-md flex-shrink-0"
        style={{
          background: `${LEVEL_COLOR[level] ?? '#6366f1'}22`,
          color: LEVEL_COLOR[level] ?? '#a5b4fc',
        }}
      >
        {level}
      </span>
    </div>
  )
}

const CATEGORIES = [
  { key: 'languages', label: 'Languages', items: skills.languages },
  { key: 'web', label: 'Web Dev', items: skills.web },
  { key: 'databases', label: 'Databases', items: skills.databases },
  { key: 'tools', label: 'Tools', items: skills.tools },
] as const

export default function Skills() {
  const [active, setActive] = useState<string>('languages')
  const { ref, visible } = useIntersection()

  const current = CATEGORIES.find((c) => c.key === active)

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`section-fade ${visible ? 'visible' : ''}`}
        >
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// tech_stack</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Technical <span className="gradient-text font-serif italic">Skills</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActive(cat.key)}
                className="px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: active === cat.key ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(99,102,241,0.06)',
                  border: active === cat.key ? 'none' : '1px solid rgba(99,102,241,0.15)',
                  color: active === cat.key ? '#fff' : 'rgba(232,237,245,0.55)',
                  transform: active === cat.key ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {current && (
            <div className="grid sm:grid-cols-2 gap-3 mb-12">
              {current.items.map((s) => (
                <SkillBadge key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
          )}

          <div
            className="rounded-2xl p-6 glass glow-border"
          >
            <p className="text-sm font-mono mb-4" style={{ color: '#6366f1' }}>// cs_fundamentals</p>
            <div className="flex flex-wrap gap-2">
              {skills.cs.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium"
                  style={{
                    background: 'rgba(99,102,241,0.08)',
                    border: '1px solid rgba(99,102,241,0.15)',
                    color: 'rgba(232,237,245,0.65)',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
