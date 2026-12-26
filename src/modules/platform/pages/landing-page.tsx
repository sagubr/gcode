import { useEffect } from 'react'
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react'
import { PublicSiteFooter } from '@/components/navigation/public-site-footer'
import { PublicSiteHeader } from '@/components/navigation/public-site-header'
import { AnimatedLinkButton } from '@/components/patterns/animated-link-button'
import SplitFlapText from '@/components/motion/split-flap-text'
import { principles, projects } from '../content/landing-content'
import { AboutSection } from '../components/about-section'
import { ContactSection } from '../components/contact-section'
import { LandingIllustration } from '../components/landing-illustrations'
import { ProjectsSection } from '../components/projects-section'
import { JournalSection } from '../components/journal-section'

export function LandingPage() {
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: 'auto' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <main className="min-h-dvh text-foreground">
      <a
        className="fixed left-3 top-3 z-50 -translate-y-24 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground focus:translate-y-0"
        href="#conteudo"
      >
        Pular para o conteúdo
      </a>
      <PublicSiteHeader />
      <div id="conteudo">
        <section id="inicio" className="relative isolate scroll-mt-20 overflow-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-52 top-8 -z-10 size-[34rem] rounded-full bg-secondary/70 blur-3xl"
          />
          <div className="mx-auto grid min-h-[min(640px,calc(100svh-4.5rem))] max-w-7xl items-center gap-8 px-4 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-16">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-extrabold tracking-[0.15em] text-(--leaf) uppercase">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-(--orange) ring-4 ring-(--orange)/15"
                />{' '}
                Estúdio independente · São Paulo, Brasil
              </p>
              <h1 className="mt-5 max-w-[12ch] font-heading text-[clamp(3.5rem,7.8vw,7rem)] leading-[0.86] font-bold tracking-[-0.09em] text-pretty">
                Construindo o <span className="text-(--coral)">próximo.</span>
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-[1.75] text-muted-foreground sm:text-xl">
                Um estúdio de uma pessoa só criando produtos digitais do primeiro rascunho ao último
                detalhe. Ideias próprias, problemas reais, software feito com intenção.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <AnimatedLinkButton href="#projetos">
                  Explorar projetos <ArrowDown aria-hidden="true" className="size-4" />
                </AnimatedLinkButton>
                <AnimatedLinkButton
                  href="/about"
                  tone="custom"
                  className="group/button min-h-12 rounded-xl border border-white/20 bg-[#151c22] px-4 text-sm font-semibold text-white shadow-none hover:border-(--leaf)/60 hover:bg-[#1b252b]"
                >
                  Meu perfil profissional{' '}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-(--leaf) transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                  />
                </AnimatedLinkButton>
              </div>
              <p className="mt-8 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <span className="grid size-5 place-items-center rounded-full bg-secondary text-primary">
                  <Check aria-hidden="true" className="size-3" />
                </span>{' '}
                Design, código e produto sob o mesmo teto.
              </p>
            </div>
            <LandingIllustration />
          </div>
        </section>
        <section aria-label="Manifesto do estúdio" className="overflow-hidden border-y border-border bg-card/65">
          <div className="mx-auto max-w-7xl overflow-x-auto px-4 py-6 sm:px-8 sm:py-8">
            <SplitFlapText
              words={['PRODUTOS COM PROPÓSITO', 'IDEIAS EM MOVIMENTO', 'FEITOS PARA PESSOAS']}
              flipDuration={0.13}
              stagger={0.018}
              cycleDelay={4200}
              flipsPerChar={2}
              tileColor="#c5ff3d"
              textColor="#090c10"
              tileRadius={5}
              gap="clamp(1px, .4vw, 4px)"
              fontSize="clamp(14px, 2.1vw, 24px)"
              padTo={23}
              depth={0.7}
              glare={0.08}
              intro={false}
            />
          </div>
        </section>
        <ProjectsSection projects={projects} />
        <AboutSection principles={principles} />
        <JournalSection />
        <ContactSection />
      </div>
      <PublicSiteFooter />
    </main>
  )
}
