import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, BookOpenText, Construction } from 'lucide-react'

const topics = ['Produto', 'Processo', 'Aprendizados']

export function JournalSection() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="diario" className="scroll-mt-20 border-y border-border bg-[#090c10]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[.16em] text-(--leaf)">
            <BookOpenText aria-hidden="true" className="size-4" /> DIÁRIO DE BORDO / 04
          </p>
          <h2 className="mt-4 max-w-[11ch] font-heading text-4xl leading-[.98] font-bold tracking-[-.075em] text-balance sm:text-6xl">
            As ideias também têm <span className="text-(--coral)">bastidores.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
            Um espaço para dividir o que acontece entre a primeira pergunta e o produto pronto:
            decisões, testes, referências e aprendizados pelo caminho.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {topics.map((topic, index) => (
              <motion.span
                key={topic}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.07 }}
                className="rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 font-mono text-[9px] tracking-[.1em] text-foreground/65"
              >
                {topic}
              </motion.span>
            ))}
          </div>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-(--coral)/20 bg-(--coral)/[.07] px-3.5 py-2 text-xs font-bold text-(--coral)">
            <Construction aria-hidden="true" className="size-4" /> Blog em construção
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Ainda sem publicações. Volte em breve.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 24, rotate: 1.5 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 110, damping: 20 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(88,215,223,.11),transparent_72%)] blur-xl"
          />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#111820] p-5 shadow-[0_28px_90px_-48px_rgba(0,0,0,.95)] sm:rounded-[1.8rem] sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[9px] tracking-[.14em] text-white/40">
              <span>G / FIELD NOTES</span>
              <span>NOTAS DE PROCESSO</span>
            </div>
            <div className="relative mt-7 flex min-h-52 items-center overflow-hidden rounded-xl bg-[#0b0f14] p-5 sm:min-h-64 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute -right-4 -bottom-14 font-heading text-[9rem] leading-none font-bold tracking-[-.12em] text-white/[.025] sm:text-[12rem]"
              >
                G.
              </span>
              <div className="relative z-10 max-w-sm">
                <p className="font-mono text-[9px] tracking-[.16em] text-(--leaf)">
                  CAPA EM TESTE / 001
                </p>
                <p className="mt-4 font-heading text-3xl leading-[.95] font-bold tracking-[-.07em] text-white sm:text-5xl">
                  Da pergunta ao <span className="text-(--coral)">produto.</span>
                </p>
                <div className="mt-6 flex items-center gap-2 font-mono text-[9px] tracking-wide text-white/35">
                  <span className="h-px w-8 bg-(--leaf)/60" /> PRIMEIRO, ENTENDER O PROBLEMA
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute top-5 right-5 grid size-9 place-items-center rounded-full border border-white/10 text-(--coral)"
              >
                <ArrowUpRight className="size-4" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {['OBSERVAR', 'EXPERIMENTAR', 'COMPARTILHAR'].map((item, index) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/[.06] bg-white/[.025] px-2 py-2.5 text-center font-mono text-[7px] tracking-[.1em] text-white/40 sm:px-3 sm:text-[8px]"
                >
                  <span
                    className={`mr-1.5 inline-block size-1.5 rounded-full ${index === 0 ? 'bg-(--coral)' : index === 1 ? 'bg-(--leaf)' : 'bg-(--orange)'}`}
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
