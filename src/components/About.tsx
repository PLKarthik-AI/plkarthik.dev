import { useEffect, useRef, useState } from 'react'
import { MapPin, Mail, Code2, Target, Lightbulb } from 'lucide-react'
import { about, personal, stats } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

function AnimatedCounter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const { ref, visible } = useIntersection(0.5)

  useEffect(() => {
    if (!visible) return
    const duration = 1200
    const steps = 40
    const stepTime = duration / steps
    const step = end / steps
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, end)
      setCount(Math.round(current))
      if (current >= end) clearInterval(timer)
    }, stepTime)
    return () => clearInterval(timer)
  }, [visible, end])

  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>}>
      {count}{suffix}
    </span>
  )
}

export default function About() {
  const { ref, visible } = useIntersection()

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`section-fade ${visible ? 'visible' : ''}`}
        >
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// about_me</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Who I <span className="gradient-text font-serif italic">Am</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed" style={{ color: 'rgba(232,237,245,0.75)' }}>
                {about.bio}
              </p>
              <p className="leading-relaxed" style={{ color: 'rgba(232,237,245,0.6)' }}>
                {about.objective}
              </p>

              <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center gap-3 text-sm" style={{ color: 'rgba(232,237,245,0.6)' }}>
                  <MapPin size={15} style={{ color: '#6366f1' }} />
                  {personal.location}
                </div>
                <div className="flex items-center gap-3 text-sm" style={{ color: 'rgba(232,237,245,0.6)' }}>
                  <Mail size={15} style={{ color: '#6366f1' }} />
                  {personal.email}
                </div>
                <div className="flex items-center gap-3 text-sm" style={{ color: 'rgba(232,237,245,0.6)' }}>
                  <Code2 size={15} style={{ color: '#6366f1' }} />
                  {about.education}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div
                className="rounded-2xl p-5 glass"
                style={{ border: '1px solid rgba(99,102,241,0.15)' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Target size={16} style={{ color: '#8b5cf6' }} />
                  <span className="text-sm font-semibold" style={{ color: '#a5b4fc' }}>Interests</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.interests.map((i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#a5b4fc' }}
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="rounded-2xl p-5 glass"
                style={{ border: '1px solid rgba(139,92,246,0.15)' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb size={16} style={{ color: '#8b5cf6' }} />
                  <span className="text-sm font-semibold" style={{ color: '#a5b4fc' }}>What I Build</span>
                </div>
                <ul className="space-y-1.5">
                  {about.building.map((b) => (
                    <li key={b} className="text-sm flex items-center gap-2" style={{ color: 'rgba(232,237,245,0.65)' }}>
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#6366f1' }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-6 text-center glass glow-border"
              >
                <div
                  className="text-4xl font-bold mb-1 font-mono gradient-text"
                >
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs font-medium" style={{ color: 'rgba(232,237,245,0.45)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
