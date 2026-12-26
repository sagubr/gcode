import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from '@/lib/utils'

type AnimatedLinkButtonProps = HTMLMotionProps<'a'> & {
  children: ReactNode
  tone?: 'accent' | 'dark' | 'custom'
  hoverEffect?: 'fill' | 'none'
}

export function AnimatedLinkButton({
  className,
  children,
  tone = 'accent',
  hoverEffect = 'fill',
  onPointerEnter,
  style,
  ...props
}: AnimatedLinkButtonProps) {
  const reduce = useReducedMotion()
  const toneClasses =
    tone === 'accent'
      ? 'bg-[#c5ff3d] font-bold text-[#090c10] hover:bg-[#b2e830] hover:text-[#090c10]'
      : tone === 'dark'
        ? 'bg-[#090c10] text-[#f1f5f7]'
        : ''
  const fillTone =
    tone === 'accent'
      ? 'before:bg-[#090c10] hover:bg-transparent hover:text-[#c5ff3d]'
      : tone === 'dark'
        ? 'before:bg-[#c5ff3d] hover:bg-transparent hover:text-[#090c10]'
        : 'before:bg-[#c5ff3d] hover:bg-transparent hover:text-[#090c10]'
  const handlePointerEnter = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    onPointerEnter?.(event)
    if (hoverEffect !== 'fill') return
    const { width, height } = event.currentTarget.getBoundingClientRect()
    const scale = Math.ceil(Math.hypot(width / 2, height) / 16) + 1
    event.currentTarget.style.setProperty('--button-fill-scale', String(scale))
  }
  return (
    <motion.a
      onPointerEnter={handlePointerEnter}
      whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={cn(
        'group/button relative isolate inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-xl border border-transparent bg-primary px-5 font-bold text-[#090c10] shadow-[0_12px_35px_-15px_rgba(197,255,61,.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        toneClasses,
        hoverEffect === 'fill' &&
          tone !== 'accent' &&
          "transition-[background-color,border-color,color] duration-300 hover:duration-[800ms] before:pointer-events-none before:absolute before:bottom-0 before:left-1/2 before:z-0 before:size-8 before:-translate-x-1/2 before:translate-y-1/2 before:origin-center before:scale-0 before:rounded-full before:content-[''] before:transition-transform before:duration-300 before:ease-in-out hover:border-transparent hover:before:scale-[var(--button-fill-scale,32)] hover:before:duration-[800ms] motion-reduce:transition-none motion-reduce:before:transition-none motion-reduce:hover:before:scale-0",
        className,
        hoverEffect === 'fill' && tone !== 'accent' && fillTone,
      )}
        style={tone === 'accent' ? { ...style, color: '#090c10' } : style}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.a>
  )
}
