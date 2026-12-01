import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types'
import { Tag } from '../ui/Tag'
import { ProjectArtwork } from '../visuals/ProjectArtwork'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-surface/30 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-surface/45">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <ProjectArtwork variant={project.visual} />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <Tag tone={project.isPlaceholder ? 'neutral' : 'accent'}>
            {project.isPlaceholder ? 'Sample' : 'Project'}
          </Tag>
        </div>
        <span className="absolute right-4 top-4 font-mono text-[9px] tracking-[0.18em] text-muted/80">
          {project.index}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
            {project.category}
          </span>
          <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.035em] text-text">
          {project.title}
        </h3>
        <p className="mt-3 text-[13px] leading-6 text-muted">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-border bg-background/35 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              View project
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
            </a>
          ) : (
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/65">
              Editable concept
            </span>
          )}
          <span className="h-1.5 w-1.5 rounded-full bg-accent/50 transition-colors group-hover:bg-accent" aria-hidden="true" />
        </div>
      </div>
    </article>
  )
}
