import { ProjectsCarousel } from './projects-carousel'
import type { LandingProject } from '../content/landing-content'

export function ProjectsSection({ projects }: { projects: readonly LandingProject[] }) {
  return (
    <section id="projetos" className="scroll-mt-20 border-y border-border bg-card/65">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24">
        <header className="mb-10 flex flex-col items-start justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-(--coral) uppercase">
              O que estou criando
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.06em] text-balance sm:text-5xl">
              Projetos em movimento<span className="text-(--coral)">.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-sm text-base leading-7 text-muted-foreground">
            Produtos digitais que começam com uma pergunta e ganham forma com cada pessoa que os
            usa.
          </p>
        </header>
        <ProjectsCarousel projects={projects} />
      </div>
    </section>
  )
}
