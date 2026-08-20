import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { navLinks, personal } from '../data/portfolioData'
import { useActiveSection } from '../hooks/useIntersection'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(navLinks.map((l) => l.href))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(3, 11, 26, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(99,102,241,0.12)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="font-serif text-xl font-semibold gradient-text"
          onClick={() => setOpen(false)}
        >
          {personal.name.trim().split(/\s+/).pop()}<span className="text-foreground/40">.</span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  color: active === link.href ? '#6366f1' : 'rgba(232,237,245,0.7)',
                  background: active === link.href ? 'rgba(99,102,241,0.08)' : 'transparent',
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={personal.resumeUrl}
            className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.3)',
              color: '#a5b4fc',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.2)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.12)' }}
          >
            <Download size={14} />
            Resume
          </a>

          <button
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: 'rgba(232,237,245,0.7)' }}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="lg:hidden px-6 pb-4 pt-2 flex flex-col gap-1"
          style={{ background: 'rgba(3,11,26,0.97)', borderBottom: '1px solid rgba(99,102,241,0.12)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2.5 px-3 rounded-lg text-sm font-medium transition-colors"
              style={{ color: 'rgba(232,237,245,0.8)' }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
