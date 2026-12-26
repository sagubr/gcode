export function ProjectIllustration({
  mark,
  logo,
  number,
  state,
  tone,
  className,
}: {
  mark: string
  logo?: string
  number: string
  state: string
  tone: 'mint' | 'peach' | 'sun'
  className?: string
}) {
  const toneClass = { mint: 'bg-secondary/80', peach: 'bg-accent/75', sun: 'bg-(--sun)/30' }[tone]
  return (
    <div
      className={`relative grid min-h-44 place-items-center overflow-hidden ${toneClass} ${className ?? ''}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-8 -right-5 size-32 rounded-full border border-foreground/[0.07]"
      />
      <span
        aria-hidden="true"
        className="absolute -top-2 -right-2 size-24 rounded-full border border-foreground/[0.07]"
      />
      <span className="absolute top-4 left-4 text-[10px] font-bold tracking-[0.12em] text-muted-foreground">
        {number} / 03
      </span>
      {logo ? (
        <img
          src={logo}
          alt="Marca Kolabora"
          className="h-12 w-auto max-w-[70%] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-14"
        />
      ) : (
        <span className="grid size-20 rotate-[-7deg] place-items-center rounded-[1.6rem] border border-border/70 bg-card/90 font-heading text-4xl font-extrabold tracking-[-0.1em] text-primary shadow-sm transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105">
          {mark}
        </span>
      )}
      <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/90 px-2.5 py-1.5 text-[10px] font-bold text-muted-foreground">
        <i className="size-1.5 rounded-full bg-(--leaf)" />
        {state}
      </span>
      <span aria-hidden="true" className="absolute bottom-4 left-4 flex items-end gap-1 opacity-45">
        <i className="h-3 w-1 rounded-full bg-primary" />
        <i className="h-5 w-1 rounded-full bg-primary" />
        <i className="h-2 w-1 rounded-full bg-primary" />
      </span>
    </div>
  )
}
