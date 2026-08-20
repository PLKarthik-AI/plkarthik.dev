import { Briefcase, Search } from 'lucide-react'
import { experience } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

export default function Experience() {
  const { ref, visible } = useIntersection()

  return (
    <section id="experience" className="py-24 px-6" style={{ background: 'rgba(9,20,40,0.5)' }}>
      <div className="max-w-4xl mx-auto">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-fade ${visible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// experience</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Work <span className="gradient-text font-serif italic">Experience</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="space-y-6">
            {experience.map((exp, i) =>
              exp.type === 'seeking' ? (
                <div
                  key={i}
                  className="glass glow-border rounded-2xl p-8 text-center"
                  style={{ border: '1px solid rgba(99,102,241,0.2)' }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                    style={{
                      background: 'rgba(99,102,241,0.12)',
                      border: '1px solid rgba(99,102,241,0.25)',
                    }}
                  >
                    <Search size={22} style={{ color: '#a5b4fc' }} />
                  </div>
                  <h3 className="font-bold text-xl mb-2" style={{ color: '#e8edf5' }}>
                    Currently Seeking Opportunities
                  </h3>
                  <p className="text-sm mb-6 max-w-md mx-auto leading-relaxed" style={{ color: 'rgba(232,237,245,0.55)' }}>
                    {exp.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff' }}
                  >
                    Get in Touch
                  </a>
                </div>
              ) : (
                <div key={i} className="glass glow-border rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)' }}
                    >
                      <Briefcase size={16} style={{ color: '#a5b4fc' }} />
                    </div>
                    <div>
                      <h3 className="font-bold" style={{ color: '#e8edf5' }}>{exp.role}</h3>
                      <p className="text-sm font-medium mb-1" style={{ color: '#6366f1' }}>{exp.company}</p>
                      <p className="text-xs mb-3 font-mono" style={{ color: 'rgba(232,237,245,0.4)' }}>{exp.period}</p>
                      <p className="text-sm leading-relaxed" style={{ color: 'rgba(232,237,245,0.6)' }}>{exp.description}</p>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
