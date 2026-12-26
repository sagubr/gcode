export function Brand({ href = '/#inicio' }: { href?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2.5 font-heading text-base font-extrabold tracking-[-0.04em]"
      aria-label="Gustavo, início"
    >
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl bg-primary font-heading text-xl font-extrabold tracking-[-0.12em] text-primary-foreground"
      >
        g<span className="text-(--orange)">.</span>
      </span>
      <span>Gustavo</span>
    </a>
  )
}
