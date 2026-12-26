import { Button as ButtonPrimitive } from '@base-ui/react/button'
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "group/button relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-transparent bg-clip-padding px-3 font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-primary font-bold text-[#090c10] hover:bg-primary/90 hover:text-[#090c10]',
        outline: 'border-border bg-background hover:bg-muted hover:text-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        accent: 'bg-accent text-accent-foreground hover:bg-accent/80',
        ghost: 'hover:bg-muted hover:text-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'min-h-11 text-base sm:min-h-9 sm:text-sm',
        sm: 'min-h-10 px-2.5 text-sm sm:min-h-8 sm:text-xs',
        lg: 'min-h-12 px-4 text-base sm:min-h-10 sm:text-sm',
        icon: 'size-10 p-0 sm:size-8',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

const fillHoverBase =
  "relative isolate overflow-hidden transition-[background-color,border-color,color] duration-300 hover:duration-[800ms] before:pointer-events-none before:absolute before:bottom-0 before:left-1/2 before:z-[-1] before:size-8 before:-translate-x-1/2 before:translate-y-1/2 before:origin-center before:scale-0 before:rounded-full before:content-[''] before:transition-transform before:duration-300 before:ease-in-out hover:border-transparent hover:before:scale-[var(--button-fill-scale,32)] hover:before:duration-[800ms] motion-reduce:transition-none motion-reduce:before:transition-none motion-reduce:hover:before:scale-0"

const fillHoverVariants = {
  default:
    'before:bg-[#a8df31] hover:bg-transparent hover:text-[#090c10] motion-reduce:hover:bg-primary/90 motion-reduce:hover:text-[#090c10]',
  outline:
    'before:bg-primary hover:bg-transparent hover:text-primary-foreground motion-reduce:hover:border-border motion-reduce:hover:bg-muted motion-reduce:hover:text-foreground',
  secondary:
    'before:bg-secondary-foreground hover:bg-transparent hover:text-secondary motion-reduce:hover:bg-secondary/80 motion-reduce:hover:text-secondary-foreground',
  accent:
    'before:bg-accent-foreground hover:bg-transparent hover:text-accent motion-reduce:hover:bg-accent/80 motion-reduce:hover:text-accent-foreground',
  ghost:
    'before:bg-primary hover:bg-transparent hover:text-primary-foreground motion-reduce:hover:bg-muted motion-reduce:hover:text-foreground',
  link: '',
} as const

function Button({
  className,
  variant,
  size,
  hoverEffect,
  onPointerEnter,
  style,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & { hoverEffect?: 'fill' }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        if (hoverEffect !== 'fill') return
        const { width, height } = event.currentTarget.getBoundingClientRect()
        const scale = Math.ceil(Math.hypot(width / 2, height) / 16) + 1
        event.currentTarget.style.setProperty('--button-fill-scale', String(scale))
      }}
      className={cn(
        buttonVariants({ variant, size }),
        hoverEffect === 'fill' && fillHoverBase,
        hoverEffect === 'fill' && fillHoverVariants[variant ?? 'default'],
        className,
      )}
      style={variant === 'default' ? { ...style, color: '#090c10' } : style}
      {...props}
    />
  )
}

export { Button, buttonVariants }
