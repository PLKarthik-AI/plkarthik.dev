import { Trophy, Code2, BookOpen, Users, GitBranch, Star } from 'lucide-react'
import { achievements } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

const TYPE_CONFIG: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  Hackathon: { icon: Trophy, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  Competition: { icon: Code2, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
  Academic: { icon: BookOpen, color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
  'Open Source': { icon: GitBranch, color: '#a5b4fc', bg: 'rgba(165,180,252,0.1)' },
  Leadership: { icon: Users, color: '#f472b6', bg: 'rgba(244,114,182,0.1)' },
}

export default function Achievements() {
  const { ref, visible } = useIntersection()

  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-fade ${visible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// achievements</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Milestones & <span className="gradient-text font-serif italic">Wins</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="relative">
            <div
              className="absolute left-5 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, #6366f1, rgba(99,102,241,0.1))' }}
            />

            <div className="space-y-6">
              {achievements.map((a, i) => {
                const cfg = TYPE_CONFIG[a.type] ?? { icon: Star, color: '#a5b4fc', bg: 'rgba(165,180,252,0.1)' }
                const Icon = cfg.icon

                return (
                  <div key={i} className="relative pl-14">
                    <div
                      className="absolute left-0 top-4 w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: cfg.bg, border: `1px solid ${cfg.color}40` }}
                    >
                      <Icon size={16} style={{ color: cfg.color }} />
                    </div>

                    <div className="glass glow-border rounded-2xl p-5 transition-all duration-200 hover:border-indigo-500/30">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-sm" style={{ color: '#e8edf5' }}>{a.title}</h3>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-medium"
                            style={{ background: cfg.bg, color: cfg.color }}
                          >
                            {a.type}
                          </span>
                          <span className="text-xs font-mono" style={{ color: 'rgba(232,237,245,0.35)' }}>
                            {a.date}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'rgba(232,237,245,0.5)' }}>
                        {a.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
