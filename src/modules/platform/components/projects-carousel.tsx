import { useRef, useState, type KeyboardEvent } from 'react'
import { MotionConfig, motion, type PanInfo } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { LandingProject } from '../content/landing-content'
import { ProjectIllustration } from './project-illustrations'

const TILTS = [0, 6, -6, 9]
const OFFSETS = [0, 42, -42, 24]
const LEAVE_DISTANCE = 700
const DRAG_DISTANCE = 90
const DRAG_VELOCITY = 480

export function ProjectsCarousel({ projects }: { projects: readonly LandingProject[] }) {
  const total = projects.length
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState<number | null>(null)
  const [incoming, setIncoming] = useState<number | null>(null)
  const [direction, setDirection] = useState<1 | -1>(1)
  const busy = useRef(false)

  const go = (nextDirection: 1 | -1) => {
    if (busy.current || total < 2) return
    busy.current = true
    setDirection(nextDirection)
    const next = (index + nextDirection + total) % total
    setLeaving(index)
    setIncoming(next)
    setIndex(next)
  }

  const settle = () => {
    setLeaving(null)
    setIncoming(null)
    busy.current = false
  }

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -DRAG_DISTANCE || info.velocity.x < -DRAG_VELOCITY) go(1)
    else if (info.offset.x > DRAG_DISTANCE || info.velocity.x > DRAG_VELOCITY) go(-1)
  }

  const handleControlKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  }

  if (total === 0) return null

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto w-full max-w-5xl">
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Projetos em destaque"
          className="relative mx-auto aspect-[0.82] w-full max-w-3xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:aspect-[1.45]"
        >
          {projects.map((project, position) => {
            const depth = (position - index + total) % total
            const isLeaving = leaving === position
            const isIncoming = incoming === position
            const pose = {
              x: OFFSETS[depth % OFFSETS.length] * (direction === 1 ? 1 : -1),
              y: depth * 6,
              rotate: TILTS[depth % TILTS.length] * (direction === 1 ? 1 : -1),
              scale: 1 - depth * 0.045,
              opacity: depth > 2 ? 0 : 1,
            }
            const travel = direction === 1 ? -LEAVE_DISTANCE : LEAVE_DISTANCE
            const animate = isLeaving
              ? { ...pose, x: travel, rotate: direction === 1 ? -14 : 14, opacity: 1 }
              : isIncoming
                ? { ...pose, x: [travel, pose.x], opacity: 1 }
                : pose
            const transition = isLeaving
              ? { duration: 0.55, delay: 0.08, ease: 'easeIn' as const }
              : isIncoming
                ? { type: 'spring' as const, stiffness: 105, damping: 16 }
                : { type: 'spring' as const, stiffness: 125, damping: 18 }
            const draggable = depth === 0 && !isLeaving && !isIncoming

            return (
              <motion.div
                key={project.number}
                aria-hidden={depth !== 0}
                inert={depth !== 0}
                className={`absolute inset-y-2 left-1/2 w-[min(78%,24rem)] -translate-x-1/2 touch-pan-y ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
                style={{
                  transformOrigin: '50% 0%',
                  zIndex: isLeaving || isIncoming ? total + 1 : total - depth,
                }}
                initial={false}
                drag={draggable ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.58}
                onDragEnd={handleDragEnd}
                animate={animate}
                transition={transition}
                onAnimationComplete={isLeaving ? settle : undefined}
              >
                <ProjectCard project={project} />
              </motion.div>
            )
          })}
        </div>

        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {projects[index].name}. {projects[index].description}
        </span>

        <div className="mt-5 flex items-center justify-center gap-4">
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-label="Projeto anterior"
            onKeyDown={handleControlKeyDown}
            onClick={() => go(-1)}
            className="rounded-full"
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <span
            className="w-12 text-center text-sm tabular-nums text-muted-foreground"
            aria-hidden="true"
          >
            {index + 1} / {total}
          </span>
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-label="Próximo projeto"
            onKeyDown={handleControlKeyDown}
            onClick={() => go(1)}
            className="rounded-full"
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </MotionConfig>
  )
}

function ProjectCard({ project }: { project: LandingProject }) {
  return (
    <article className="h-full">
      <Card className="h-full rounded-[1.5rem] border-border/80 bg-background shadow-[0_28px_72px_-34px_rgba(18,60,56,0.34)]">
        <ProjectIllustration
          mark={project.mark}
          logo={project.logo}
          number={project.number}
          state={project.state}
          tone={project.tone}
          className="min-h-0 flex-1"
        />
        <div className="flex flex-col p-5 sm:p-6">
          <p className="text-[10px] font-extrabold tracking-[0.12em] text-(--coral) uppercase">
            {project.category}
          </p>
          <h3 className="mt-2 font-heading text-xl font-bold tracking-[-0.04em] sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {project.description}
          </p>
          <Button
            nativeButton={false}
            render={
              <a
                href={project.href ?? '#contato'}
                aria-label={
                  project.href ? `Visitar ${project.name}` : `Conversar sobre ${project.name}`
                }
                target={project.href ? '_blank' : undefined}
                rel={project.href ? 'noreferrer' : undefined}
              />
            }
            variant="default"
            size="lg"
            hoverEffect="fill"
            className="mt-3 h-11 min-w-0 justify-between gap-2 rounded-full px-4 text-sm"
          >
            {project.href ? `Visitar ${project.name}` : 'Conversar sobre o projeto'}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover/button:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
            />
          </Button>
        </div>
      </Card>
    </article>
  )
}
