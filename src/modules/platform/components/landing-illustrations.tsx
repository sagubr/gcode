import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { LiquidMetalShader } from '@/components/motion/liquid-metal-shader'

const work = [
  {
    name: 'Kolabora',
    category: 'PRODUTO PRÓPRIO',
    mark: 'K',
    tone: 'lime',
    position: 'left-[1%] top-[18%]',
  },
  {
    name: 'Product lab',
    category: 'EM EXPLORAÇÃO',
    mark: '✳',
    tone: 'violet',
    position: 'right-0 top-[45%]',
  },
  {
    name: 'Notas de processo',
    category: 'EM BREVE',
    mark: 'N°',
    tone: 'cyan',
    position: 'bottom-[12%] left-[7%]',
  },
] as const

export function LandingIllustration() {
  const reduceMotion = useReducedMotion()
  return (
    <div
      className="relative mx-auto flex min-h-[25rem] w-full max-w-[38rem] items-center justify-center py-8 sm:min-h-[34rem]"
      aria-label="Visualização interativa de um núcleo de produto digital com projetos em órbita"
      role="img"
    >
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(200,255,74,.15),rgba(88,215,223,.09)_35%,rgba(170,145,255,.05)_52%,transparent_72%)] blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[11%] rounded-full border border-white/[.07]"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[17%] rounded-full border border-dashed border-(--leaf)/20"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
      />
      <div className="relative z-10 aspect-square w-[72%] max-w-[26rem] overflow-hidden rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(88,215,223,.16),rgba(10,13,18,.1)_66%)] [mask-image:radial-gradient(circle,black_54%,transparent_74%)]">
        <LiquidMetalShader className="size-full" />
      </div>
      <div className="absolute right-[10%] top-[11%] z-20 flex items-center gap-2 rounded-full border border-(--coral)/20 bg-[#10150a]/90 px-3 py-2 font-mono text-[9px] tracking-[.12em] text-(--coral) shadow-[0_0_30px_rgba(200,255,74,.12)] backdrop-blur-md sm:right-[12%] sm:top-[10%]">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-(--coral) opacity-40" />
          <span className="relative inline-flex size-2 rounded-full bg-(--coral)" />
        </span>
        PRODUCT SYSTEM / LIVE
      </div>
      {work.map((project, index) => (
        <motion.div
          key={project.name}
          aria-hidden="true"
          className={`absolute z-20 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#111720]/95 px-2.5 py-2 shadow-[0_18px_55px_-25px_rgba(0,0,0,.9)] backdrop-blur-md sm:gap-3 sm:rounded-2xl sm:px-3.5 sm:py-3 ${project.position}`}
          initial={false}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, index === 1 ? -7 : 6, 0], rotate: index === 2 ? [0, 1.5, 0] : [0, -1, 0] }
          }
          transition={{ duration: 4.2 + index * 0.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span
            className={`grid size-8 place-items-center rounded-lg font-heading text-xs font-black sm:size-10 sm:rounded-xl ${project.tone === 'lime' ? 'bg-(--coral) text-[#10150a]' : project.tone === 'violet' ? 'bg-(--orange) text-[#14111c]' : 'bg-(--leaf) text-[#091518]'}`}
          >
            {project.mark}
          </span>
          <span>
            <span className="block text-[10px] font-bold text-white sm:text-xs">
              {project.name}
            </span>
            <span className="mt-0.5 block font-mono text-[7px] tracking-[.1em] text-white/40 sm:text-[8px]">
              {project.category}
            </span>
          </span>
          <MoveUpRight aria-hidden="true" className="ml-1 size-3 text-white/40" />
        </motion.div>
      ))}
      <div
        aria-hidden="true"
        className="absolute bottom-[7%] right-[12%] z-20 grid size-10 place-items-center rounded-full border border-white/10 bg-white/[.06] text-white/75 backdrop-blur-md"
      >
        <ArrowUpRight className="size-4" />
      </div>
    </div>
  )
}
