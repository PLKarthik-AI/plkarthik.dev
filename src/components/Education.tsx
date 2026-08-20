import { GraduationCap, MapPin, Calendar, Star } from 'lucide-react'
import { education } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

export default function Education() {
  const { ref, visible } = useIntersection()

  return (
    <section id="education" className="py-24 px-6" style={{ background: 'rgba(9,20,40,0.5)' }}>
      <div className="max-w-4xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`section-fade ${visible ? 'visible' : ''}`}
        >
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// education</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              My <span className="gradient-text font-serif italic">Journey</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="relative">
            <div
              className="absolute left-5 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, #6366f1, rgba(99,102,241,0.1))' }}
            />

            <div className="space-y-8">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="relative pl-14"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div
                    className="absolute left-0 top-5 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.15))',
                      border: '1px solid rgba(99,102,241,0.3)',
                    }}
                  >
                    <GraduationCap size={16} style={{ color: '#a5b4fc' }} />
                  </div>

                  <div
                    className="rounded-2xl p-6 glass glow-border transition-all duration-300 hover:border-indigo-500/30"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-bold text-lg leading-tight mb-1" style={{ color: '#e8edf5' }}>
                          {edu.degree}
                        </h3>
                        <p className="font-semibold text-sm" style={{ color: '#a5b4fc' }}>
                          {edu.institution}
                        </p>
                      </div>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-mono font-semibold flex-shrink-0"
                        style={{
                          background: 'rgba(99,102,241,0.12)',
                          border: '1px solid rgba(99,102,241,0.25)',
                          color: '#818cf8',
                        }}
                      >
                        {edu.cgpa}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs mb-4" style={{ color: 'rgba(232,237,245,0.45)' }}>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        {edu.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((a) => (
                        <span
                          key={a}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs"
                          style={{ background: 'rgba(139,92,246,0.08)', color: 'rgba(232,237,245,0.55)' }}
                        >
                          <Star size={10} style={{ color: '#8b5cf6' }} />
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
