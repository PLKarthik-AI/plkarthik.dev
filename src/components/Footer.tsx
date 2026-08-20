import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { personal, navLinks } from '../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="py-12 px-6 border-t"
      style={{ borderColor: 'rgba(99,102,241,0.12)', background: 'rgba(3,11,26,0.8)' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="font-serif text-2xl font-semibold gradient-text mb-2">
              {personal.name.trim().split(/\s+/).pop()}<span style={{ color: 'rgba(232,237,245,0.3)' }}>.</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(232,237,245,0.4)' }}>
              Building solutions. Learning continuously. Creating impact.
            </p>
          </div>

          <div>
            <p className="text-xs font-mono mb-4" style={{ color: '#6366f1' }}>// navigation</p>
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-xs transition-colors"
                  style={{ color: 'rgba(232,237,245,0.4)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#a5b4fc' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(232,237,245,0.4)' }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-mono mb-4" style={{ color: '#6366f1' }}>// connect</p>
            <div className="flex gap-3">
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
                  className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
                  style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)', color: 'rgba(232,237,245,0.45)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#a5b4fc' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(232,237,245,0.45)' }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pt-6 text-center text-xs font-mono border-t"
          style={{ borderColor: 'rgba(99,102,241,0.08)', color: 'rgba(232,237,245,0.25)' }}
        >
          © {year} {personal.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
