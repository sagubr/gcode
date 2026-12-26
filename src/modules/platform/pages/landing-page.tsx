import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { PublicSiteFooter } from '@/components/navigation/public-site-footer'
import { PublicSiteHeader } from '@/components/navigation/public-site-header'
import { AnimatedLinkButton } from '@/components/patterns/animated-link-button'
import { principles, projects } from '../content/landing-content'
import { AboutSection } from '../components/about-section'
import { ContactSection } from '../components/contact-section'
import { LandingIllustration } from '../components/landing-illustrations'
import { ProjectsSection } from '../components/projects-section'
import { JournalSection } from '../components/journal-section'

const manifestoLines = [
  'Problemas reais pedem produtos bem pensados.',
  'Da ideia inicial à experiência final.',
  'Produto, design e código no mesmo processo.',
] as const

function ManifestoBanner() {
  const [activeLine, setActiveLine] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveLine((current) => (current + 1) % manifestoLines.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section aria-label="Manifesto do estúdio" className="border-y border-border bg-card/65">
      <div className="mx-auto flex min-h-28 max-w-7xl flex-col items-center justify-center gap-2 px-4 py-6 text-center sm:min-h-32 sm:px-8">
        <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.16em] text-(--leaf) uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-(--coral)" />
          Do rascunho ao produto
        </p>
        <div className="relative grid min-h-9 place-items-center sm:min-h-11">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeLine}
              aria-live="off"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="font-heading text-[clamp(1.1rem,2.6vw,1.9rem)] font-semibold tracking-[-0.035em] text-foreground text-balance"
            >
              {manifestoLines[activeLine]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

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
                  tone="dark"
                  className="group/button min-h-12 rounded-xl border border-white/20 px-4 text-sm shadow-none hover:border-(--leaf)/60"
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
        <ManifestoBanner />
        <ProjectsSection projects={projects} />
        <AboutSection principles={principles} />
        <JournalSection />
        <ContactSection />
      </div>
      <PublicSiteFooter />
    </main>
  )
}
