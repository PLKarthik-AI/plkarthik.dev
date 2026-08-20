import { useState } from 'react'
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { personal } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const { ref, visible } = useIntersection()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  const inputStyle = (field: string) => ({
    background: 'rgba(9,20,40,0.6)',
    border: `1px solid ${errors[field] ? 'rgba(239,68,68,0.4)' : 'rgba(99,102,241,0.18)'}`,
    color: '#e8edf5',
    borderRadius: '12px',
    outline: 'none',
    width: '100%',
    padding: '10px 14px',
    fontSize: '14px',
    transition: 'border-color 0.2s',
  })

  return (
    <section id="contact" className="py-24 px-6" style={{ background: 'rgba(9,20,40,0.3)' }}>
      <div className="max-w-5xl mx-auto">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-fade ${visible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// get_in_touch</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Let&apos;s <span className="gradient-text font-serif italic">Connect</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(232,237,245,0.6)' }}>
                I'm actively looking for internship and placement opportunities. Whether you have a role, a project idea, or just want to connect — my inbox is open.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
                  { icon: MapPin, label: 'Location', value: personal.location, href: '#' },
                  { icon: GithubIcon, label: 'GitHub', value: personal.github.replace('https://', ''), href: personal.github },
                  { icon: LinkedinIcon, label: 'LinkedIn', value: personal.linkedin.replace('https://www.linkedin.com/in/', 'linkedin.com/in/').replace('https://', ''), href: personal.linkedin },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:scale-[1.02] glass"
                    style={{ border: '1px solid rgba(99,102,241,0.12)' }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(99,102,241,0.12)' }}
                    >
                      <Icon size={14} style={{ color: '#a5b4fc' }} />
                    </div>
                    <div>
                      <div className="text-xs" style={{ color: 'rgba(232,237,245,0.35)' }}>{label}</div>
                      <div className="text-sm font-medium" style={{ color: '#dde5f0' }}>{value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="glass glow-border rounded-2xl p-6 space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,237,245,0.5)' }}>
                      Name *
                    </label>
                    <input
                      style={inputStyle('name')}
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      onFocus={(e) => { if (!errors.name) (e.target as HTMLInputElement).style.borderColor = 'rgba(99,102,241,0.5)' }}
                      onBlur={(e) => { if (!errors.name) (e.target as HTMLInputElement).style.borderColor = 'rgba(99,102,241,0.18)' }}
                    />
                    {errors.name && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,237,245,0.5)' }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      style={inputStyle('email')}
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@example.com"
                      onFocus={(e) => { if (!errors.email) (e.target as HTMLInputElement).style.borderColor = 'rgba(99,102,241,0.5)' }}
                      onBlur={(e) => { if (!errors.email) (e.target as HTMLInputElement).style.borderColor = 'rgba(99,102,241,0.18)' }}
                    />
                    {errors.email && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,237,245,0.5)' }}>
                    Subject *
                  </label>
                  <input
                    style={inputStyle('subject')}
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    placeholder="Internship opportunity / Collaboration / ..."
                    onFocus={(e) => { if (!errors.subject) (e.target as HTMLInputElement).style.borderColor = 'rgba(99,102,241,0.5)' }}
                    onBlur={(e) => { if (!errors.subject) (e.target as HTMLInputElement).style.borderColor = 'rgba(99,102,241,0.18)' }}
                  />
                  {errors.subject && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(232,237,245,0.5)' }}>
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    style={{ ...inputStyle('message'), resize: 'vertical' }}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about the opportunity or project..."
                    onFocus={(e) => { if (!errors.message) (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(99,102,241,0.5)' }}
                    onBlur={(e) => { if (!errors.message) (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(99,102,241,0.18)' }}
                  />
                  {errors.message && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff' }}
                >
                  {status === 'sending' ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <div className="flex items-center gap-2 text-sm p-3 rounded-xl" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
                    <CheckCircle size={15} />
                    Message sent! I&apos;ll get back to you soon.
                  </div>
                )}
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-sm p-3 rounded-xl" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>
                    <AlertCircle size={15} />
                    Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
