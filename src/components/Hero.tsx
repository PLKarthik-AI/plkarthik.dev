import { useEffect, useRef, useState } from 'react'
import { Mail, ArrowDown, Download, Eye } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { personal } from '../data/portfolioData'
import { motion } from 'framer-motion'
import SplitFlapText from './SplitFlapText'

function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            animationDuration: `${8 + Math.random() * 12}s`,
            animationDelay: `${Math.random() * 10}s`,
            background: i % 3 === 0 ? 'rgba(139,92,246,0.7)' : 'rgba(99,102,241,0.6)',
          }}
        />
      ))}
    </div>
  )
}

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

function NameFlap() {
  const [flipKey, setFlipKey] = useState(0)

  return (
    <span
      onClick={() => setFlipKey(k => k + 1)}
      title="Tap to replay"
      style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
      role="button"
      aria-label={`${personal.name} — tap to replay animation`}
    >
      <SplitFlapText
        key={flipKey}
        words={[' '.repeat(personal.name.length), personal.name.toUpperCase()]}
        flipDuration={0.12}
        stagger={0.06}
        cycleDelay={300}
        charset="alpha"
        flipsPerChar={8}
        tileColor="#1e1b4b"
        textColor="#f8fafc"
        tileRadius={6}
        gap={4}
        fontSize="1em"
        padTo={personal.name.length}
        loop={false}
      />
    </span>
  )
}

export default function Hero() {
  const meshRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!meshRef.current) return
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      meshRef.current.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)`
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(99,102,241,0.15) 0%, transparent 60%)',
      }}
    >
      <Particles />

      <div ref={meshRef} className="absolute inset-0 transition-all duration-700 pointer-events-none" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(99,102,241,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-mono font-medium"
            style={{
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.25)',
              color: '#a5b4fc',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Open to internship opportunities
          </span>
        </motion.div>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div
            className="w-24 h-24 rounded-full mx-auto mb-6 overflow-hidden"
            style={{
              border: '2px solid rgba(99,102,241,0.4)',
              boxShadow: '0 0 32px rgba(99,102,241,0.3)',
            }}
          >
            <img
              src={personal.avatar}
              alt={personal.name}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.h1
          variants={fade}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 leading-tight"
          style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.02em' }}
        >
          <span style={{ color: 'rgba(232,237,245,0.9)' }}>Hi, I&apos;m{' '}</span>
          <NameFlap />
        </motion.h1>

        <motion.p
          variants={fade}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl font-mono mb-4"
          style={{ color: '#6366f1' }}
        >
          {personal.tagline}
        </motion.p>

        <motion.p
          variants={fade}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'rgba(232,237,245,0.65)' }}
        >
          {personal.intro}
        </motion.p>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#fff',
              boxShadow: '0 4px 24px rgba(99,102,241,0.35)',
            }}
          >
            <Eye size={16} />
            View My Projects
          </a>
          <a
            href={personal.resumeUrl}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 glass"
            style={{ color: '#a5b4fc' }}
          >
            <Download size={16} />
            Download Resume
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105"
            style={{
              background: 'rgba(232,237,245,0.04)',
              border: '1px solid rgba(232,237,245,0.12)',
              color: 'rgba(232,237,245,0.8)',
            }}
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          {[
            { icon: GithubIcon, href: personal.github, label: 'GitHub' },
            { icon: LinkedinIcon, href: personal.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: `mailto:${personal.email}`, label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2.5 rounded-xl transition-all duration-200 hover:scale-110"
              style={{
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.18)',
                color: 'rgba(232,237,245,0.6)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.color = '#a5b4fc'
                el.style.borderColor = 'rgba(99,102,241,0.4)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.color = 'rgba(232,237,245,0.6)'
                el.style.borderColor = 'rgba(99,102,241,0.18)'
              }}
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-mono transition-opacity hover:opacity-80"
          style={{ color: 'rgba(232,237,245,0.3)' }}
        >
          <span>Scroll down</span>
          <ArrowDown size={14} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  )
}
