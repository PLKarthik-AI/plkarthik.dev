import { ExternalLink, ChevronRight } from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import { projects, personal } from '../data/portfolioData'
import { useIntersection } from '../hooks/useIntersection'

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, visible } = useIntersection(0.1)

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="rounded-2xl overflow-hidden glow-border group transition-all duration-500"
      style={{
        transitionDelay: `${index * 0.1}s`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        background: 'rgba(9,20,40,0.8)',
      }}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(3,11,26,0.9) 0%, rgba(3,11,26,0.3) 60%, transparent 100%)' }}
        />
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-bold text-xl leading-tight" style={{ color: '#e8edf5' }}>{project.title}</h3>
          <p className="text-xs font-mono" style={{ color: '#a5b4fc' }}>{project.subtitle}</p>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,237,245,0.6)' }}>
          {project.description}
        </p>

        <div className="mb-4">
          <p className="text-xs font-mono mb-2" style={{ color: '#6366f1' }}>Key Features</p>
          <ul className="grid grid-cols-2 gap-1">
            {project.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(232,237,245,0.5)' }}>
                <ChevronRight size={10} style={{ color: '#6366f1', flexShrink: 0 }} />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md text-xs font-mono"
              style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8' }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-105"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#a5b4fc' }}
          >
            <GithubIcon size={13} /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff' }}
          >
            <ExternalLink size={13} /> Live Demo
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, visible } = useIntersection()

  return (
    <section id="projects" className="py-24 px-6" style={{ background: 'rgba(9,20,40,0.4)' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-fade ${visible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <p className="text-sm font-mono mb-3" style={{ color: '#6366f1' }}>// featured_projects</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              What I&apos;ve <span className="gradient-text font-serif italic">Built</span>
            </h2>
            <div className="w-12 h-0.5 mx-auto" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 glass glow-border"
            style={{ color: '#a5b4fc' }}
          >
            <GithubIcon size={16} />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
