import { ArrowUpRight, BriefcaseBusiness, Code2, Layers3, Sparkles } from 'lucide-react'
import { AnimatedLinkButton } from '@/components/patterns/animated-link-button'
import { experience } from '../content/about-content'

type Principle = {
  number: string
  title: string
  description: string
  icon: 'layers' | 'code' | 'sparkles'
}

const icons = { layers: Layers3, code: Code2, sparkles: Sparkles }
const tones = [
  'bg-secondary text-primary',
  'bg-accent text-accent-foreground',
  'bg-(--sun)/30 text-(--coral)',
]

export function AboutSection({ principles }: { principles: readonly Principle[] }) {
  return (
    <section id="sobre" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="max-w-lg">
            <p className="text-sm font-bold tracking-[0.16em] text-(--leaf) uppercase">
              Sobre o estúdio
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.06em] text-balance sm:text-5xl">
              Pequeno por escolha. <span className="text-(--coral)">Ambicioso por natureza.</span>
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              Sou Gustavo: produto, design e engenharia reunidos em um só lugar. Trabalho com
              autonomia, penso no sistema inteiro e construo cada ideia para sair da tela e
              encontrar pessoas.
            </p>
            <AnimatedLinkButton
              href="/about"
              className="group/button mt-6 min-h-10 rounded-full px-4 text-sm shadow-none"
            >
              Ver perfil completo{' '}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              />
            </AnimatedLinkButton>

            <div className="mt-12 border-t border-border pt-5">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[.14em] text-muted-foreground uppercase">
                <BriefcaseBusiness aria-hidden="true" className="size-4 text-(--leaf)" /> Caminho
                até aqui
              </p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground/75">
                Versão inicial editável — substituir por empresas e períodos reais.
              </p>
              <div className="relative mt-6 space-y-0 before:absolute before:top-2 before:bottom-5 before:left-[5px] before:w-px before:bg-border">
                {experience.map((item, index) => (
                  <article
                    key={item.period}
                    className="relative grid grid-cols-[1.25rem_1fr] gap-3 pb-7 last:pb-0"
                  >
                    <span
                      className={`relative z-10 mt-1 size-[11px] rounded-full border-2 border-background ${index === 0 ? 'bg-(--coral) ring-4 ring-(--coral)/15' : 'bg-muted-foreground/45'}`}
                    />
                    <div>
                      <p className="font-mono text-[10px] tracking-[.12em] text-(--leaf)">
                        {item.period}
                      </p>
                      <h3 className="mt-1 font-heading text-sm font-bold tracking-tight">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                        {item.company}
                      </p>
                      <p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="self-center border-t border-border">
            <p className="mb-2 pt-5 font-mono text-[10px] tracking-[.15em] text-muted-foreground">
              COMO A GENTE CONSTRÓI
            </p>
            {principles.map(({ number, title, description, icon }, index) => {
              const Icon = icons[icon]
              return (
                <article
                  key={number}
                  className="grid min-h-24 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-4"
                >
                  <span className={`grid size-10 place-items-center rounded-xl ${tones[index]}`}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold tracking-[-0.03em]">{title}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
                  </div>
                  <span className="self-start pt-2 font-mono text-[10px] font-bold text-muted-foreground">
                    {number}
                  </span>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
