import { ArrowRight } from 'lucide-react'
import { projects } from '../../data/projects'
import { ProjectCard } from '../projects/ProjectCard'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="section-space relative">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="Experiments & Creations."
            description="A growing shelf of ideas where science, play, and technology overlap."
          />
          <Reveal delay={0.16} className="shrink-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/40 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Sample concepts / replace with your work
            </span>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface/25 px-5 py-5 sm:flex-row sm:items-center md:px-6">
            <div>
              <p className="font-display text-base font-medium text-text">
                More experiments are always in progress.
              </p>
              <p className="mt-1 text-xs text-muted">
                Have an idea worth building? The door is open.
              </p>
            </div>
            <ButtonLink href="#contact" variant="secondary" size="md">
              Start a conversation
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
