import { ArrowUpRight } from 'lucide-react'
import { AnimatedLinkButton } from '@/components/patterns/animated-link-button'

export function ContactSection() {
  return (
    <section id="contato" className="scroll-mt-20 px-4 pb-16 sm:px-8 sm:pb-20">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-7 overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground shadow-[0_24px_80px_-44px_rgba(18,60,56,0.85)] sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-20">
        <span
          aria-hidden="true"
          className="absolute -right-12 -bottom-36 size-80 rounded-full border border-primary-foreground/10 sm:size-[28rem]"
        />
        <span
          aria-hidden="true"
          className="absolute right-20 -bottom-52 size-96 rounded-full border border-primary-foreground/10"
        />
        <div className="relative max-w-2xl">
          <p className="text-sm font-bold tracking-[0.16em] text-primary-foreground/70 uppercase">
            Uma ideia na cabeça?
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.06em] text-balance sm:text-5xl">
            Vamos tirar ela do papel.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-primary-foreground/75">
            Se você tem uma ideia, um problema interessante ou quer trocar sobre produtos digitais,
            vou gostar de conversar.
          </p>
        </div>
        <AnimatedLinkButton
          href="mailto:SEU_EMAIL_AQUI"
          tone="dark"
          className="relative z-10 min-h-12 w-full shrink-0 rounded-xl px-5 shadow-none sm:w-auto"
        >
          Vamos conversar
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
          />
        </AnimatedLinkButton>
      </div>
    </section>
  )
}
