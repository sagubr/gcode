import { ArrowDown, ArrowLeft, ArrowUpRight, Code2, Layers3, Printer, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { AnimatedLinkButton } from '@/components/patterns/animated-link-button'
import { PublicSiteFooter } from '@/components/navigation/public-site-footer'
import { PublicSiteHeader } from '@/components/navigation/public-site-header'
import { Button } from '@/components/ui/button'
import { usePageMetadata } from '@/lib/use-page-metadata'
import { experience } from '../content/about-content'

const specialties = [
  {
    icon: Layers3,
    title: 'Produto',
    text: 'Entender problemas, definir direção e transformar ideias em produtos úteis.',
  },
  {
    icon: Sparkles,
    title: 'Experiência',
    text: 'Criar interfaces claras, cuidadosas e fáceis de navegar.',
  },
  {
    icon: Code2,
    title: 'Engenharia',
    text: 'Construir aplicações consistentes, acessíveis e preparadas para evoluir.',
  },
]

export function AboutPage() {
  usePageMetadata({
    title: 'Sobre Gustavo | Product builder, UX e produtos digitais',
    description:
      'Conheça o trabalho de Gustavo: estratégia de produto, UX, design systems e desenvolvimento frontend para produtos digitais.',
    canonical: 'https://gcode.dev.br/about',
  })
  const reduceMotion = useReducedMotion()
  return (
    <main className="min-h-dvh text-foreground">
      <PublicSiteHeader page="about" />
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <section className="grid gap-10 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <a
              href="/#inicio"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" /> Voltar ao estúdio
            </a>
            <p className="mt-9 flex items-center gap-2 font-mono text-[11px] font-bold tracking-[.16em] text-(--leaf) uppercase">
              <span className="size-2 rounded-full bg-(--coral) shadow-[0_0_14px_var(--coral)]" />{' '}
              Perfil profissional
            </p>
            <h1 className="mt-4 font-heading text-[clamp(3.5rem,8vw,7rem)] leading-[.88] font-bold tracking-[-.09em]">
              Gustavo<span className="text-(--coral)">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Product builder — conecto estratégia, design e tecnologia para transformar problemas
              reais em produtos digitais.
            </p>
            <p className="mt-4 font-mono text-xs tracking-wide text-muted-foreground">
              ESTÚDIO INDEPENDENTE <span className="px-2 text-(--leaf)">/</span> PRODUTOS DIGITAIS
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => window.print()}
              className="group inline-flex min-h-12 items-center gap-2 rounded-xl px-4 text-sm font-semibold print:hidden"
            >
              <Printer
                aria-hidden="true"
                className="size-4 text-(--leaf) transition-transform group-hover:-rotate-12"
              />{' '}
              Salvar currículo em PDF
            </Button>
            <AnimatedLinkButton href="/#contato" className="min-h-12 rounded-xl px-4 text-sm">
              <span>Entrar em contato</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              />
            </AnimatedLinkButton>
          </div>
        </section>

        <section className="grid gap-10 border-t border-border py-14 lg:grid-cols-[.65fr_1.35fr] lg:gap-20 lg:py-20">
          <div>
            <p className="font-mono text-[10px] tracking-[.16em] text-(--leaf)">01 / RESUMO</p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-.05em] sm:text-3xl">
              Um pouco sobre meu trabalho
            </h2>
          </div>
          <div className="max-w-3xl space-y-4 text-base leading-7 text-muted-foreground">
            <p>
              Sou um profissional de produto digital com perfil generalista e mão na massa. Gosto de
              trabalhar entre áreas: compreender o contexto, organizar uma solução, desenhar a
              experiência e participar da implementação.
            </p>
            <p>
              Hoje também desenvolvo produtos próprios, explorando oportunidades em que software
              pode simplificar tarefas e aproximar pessoas. Me interesso por times que valorizam
              autonomia, colaboração e qualidade no detalhe.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['Product thinking', 'UX / UI', 'Frontend', 'Design systems', 'Prototipação'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[10px] tracking-wide text-foreground/75"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-8 border-t border-border py-14 lg:grid-cols-[.65fr_1.35fr] lg:gap-20 lg:py-20">
          <div>
            <p className="font-mono text-[10px] tracking-[.16em] text-(--leaf)">02 / EXPERIÊNCIA</p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-.05em] sm:text-3xl">
              O caminho até aqui
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              Experiências demonstrativas. Empresas, cargos e datas serão atualizados com seu
              histórico real.
            </p>
          </div>
          <div className="relative space-y-0 before:absolute before:top-2 before:bottom-5 before:left-[5px] before:w-px before:bg-border">
            {experience.map((item, index) => (
              <motion.article
                key={item.period}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative grid grid-cols-[1.25rem_1fr] gap-4 pb-9 last:pb-0"
              >
                <span
                  className={`relative z-10 mt-1 size-[11px] rounded-full border-2 border-background ${index === 0 ? 'bg-(--coral) ring-4 ring-(--coral)/15' : 'bg-muted-foreground/45'}`}
                />
                <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-start">
                  <div>
                    <h3 className="font-heading text-lg font-bold tracking-tight">{item.role}</h3>
                    <p className="mt-1 text-sm font-medium text-(--leaf)">{item.company}</p>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-wide text-muted-foreground sm:pt-1">
                    {item.period}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="border-t border-border py-14 lg:py-20">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] tracking-[.16em] text-(--leaf)">
                03 / COMO POSSO CONTRIBUIR
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-.05em] sm:text-3xl">
                Da ideia à entrega
              </h2>
            </div>
            <ArrowDown aria-hidden="true" className="mb-1 size-5 text-(--coral)" />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {specialties.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="rounded-2xl border border-border bg-card/70 p-5 sm:p-6"
              >
                <div
                  className={`grid size-10 place-items-center rounded-xl ${index === 0 ? 'bg-(--coral) text-[#090c10]' : index === 1 ? 'bg-(--orange) text-[#14111c]' : 'bg-(--leaf) text-[#091518]'}`}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-16 mt-4 overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#c5ff3d] px-6 py-10 text-[#090c10] sm:px-10 sm:py-12 print:hidden">
          <div className="flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[.15em] text-[#090c10]/70">
                PRÓXIMO CAPÍTULO
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-[-.06em] sm:text-4xl">
                Vamos fazer algo útil?
              </h2>
            </div>
            <AnimatedLinkButton
              href="/#contato"
              tone="dark"
              className="min-h-12 rounded-xl px-5 shadow-none"
            >
              Falar comigo
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              />
            </AnimatedLinkButton>
          </div>
        </section>
      </div>
      <PublicSiteFooter />
    </main>
  )
}
