import { Brain, Code2, ExternalLink } from 'lucide-react'
import { dsaTopics, personal } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

const platforms = [
  { name: 'LeetCode', href: personal.leetcode, color: '#f59e0b' },
  { name: 'HackerRank', href: personal.hackerrank, color: '#22c55e' },
  { name: 'GitHub', href: personal.github, color: '#a5b4fc' },
]

export default function DSA() {
  const { ref, visible } = useIntersection()

  return (
    <section id="dsa" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-fade ${visible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// problem_solving</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              DSA & <span className="gradient-text font-serif italic">Coding</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="glass glow-border rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Brain size={16} style={{ color: '#8b5cf6' }} />
                  <span className="text-sm font-semibold" style={{ color: '#a5b4fc' }}>Topics Practiced</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {dsaTopics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 cursor-default"
                      style={{
                        background: 'rgba(99,102,241,0.08)',
                        border: '1px solid rgba(99,102,241,0.18)',
                        color: 'rgba(232,237,245,0.7)',
                      }}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="glass glow-border rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Code2 size={15} style={{ color: '#6366f1' }} />
                  <span className="text-sm font-semibold" style={{ color: '#a5b4fc' }}>Coding Profiles</span>
                </div>
                <div className="flex flex-col gap-2">
                  {platforms.map((p) => (
                    <a
                      key={p.name}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02]"
                      style={{
                        background: `${p.color}0d`,
                        border: `1px solid ${p.color}28`,
                        color: p.color,
                      }}
                    >
                      {p.name}
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass glow-border rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold font-mono mb-1 gradient-text">∞</div>
                <div className="text-xs" style={{ color: 'rgba(232,237,245,0.4)' }}>Problems & Growing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
