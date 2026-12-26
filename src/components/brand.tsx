export function Brand({ href = '/#inicio' }: { href?: string }) {
  return (
    <a
      href={href}
      className="inline-flex shrink-0 items-center"
      aria-label="gcode, início"
    >
      <img src="/logo-dark.svg" alt="gcode" width="104" height="36" className="h-9 w-[104px]" />
    </a>
  )
}
