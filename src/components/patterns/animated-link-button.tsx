import type { ReactNode } from 'react'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { cn } from '@/lib/utils'

type AnimatedLinkButtonProps = HTMLMotionProps<'a'> & {
  children: ReactNode
  tone?: 'accent' | 'dark'
}

export function AnimatedLinkButton({
  className,
  children,
  tone = 'accent',
  style,
  ...props
}: AnimatedLinkButtonProps) {
  const reduce = useReducedMotion()
  const toneClasses =
    tone === 'accent'
      ? 'button-primary font-bold'
      : tone === 'dark'
        ? 'button-dark font-bold'
        : ''
  return (
    <motion.a
      whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={cn(
        'group/button relative isolate inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-transparent px-5 font-semibold shadow-[0_12px_35px_-15px_rgba(197,255,61,.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        toneClasses,
        className,
      )}
      style={style}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.a>
  )
}
