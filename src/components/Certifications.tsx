import { Award, ExternalLink, Calendar } from 'lucide-react'
import { certifications } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

export default function Certifications() {
  const { ref, visible } = useIntersection()

  return (
    <section id="certifications" className="py-24 px-6" style={{ background: 'rgba(9,20,40,0.4)' }}>
      <div className="max-w-5xl mx-auto">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-fade ${visible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// certifications</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Credentials & <span className="gradient-text font-serif italic">Learning</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="glass glow-border rounded-2xl p-5 group transition-all duration-300 hover:border-indigo-500/30"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)' }}
                  >
                    <Award size={16} style={{ color: '#a5b4fc' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm leading-snug mb-1" style={{ color: '#e8edf5' }}>
                      {cert.name}
                    </h3>
                    <p className="text-xs font-medium mb-2" style={{ color: '#6366f1' }}>{cert.org}</p>
                    <div className="flex items-center gap-1.5 text-xs mb-3" style={{ color: 'rgba(232,237,245,0.4)' }}>
                      <Calendar size={11} />
                      {cert.date}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {cert.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-xs"
                          style={{ background: 'rgba(139,92,246,0.1)', color: '#c4b5fd' }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                      style={{ color: 'rgba(232,237,245,0.35)' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#a5b4fc' }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(232,237,245,0.35)' }}
                    >
                      <ExternalLink size={11} />
                      Verify Certificate
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
