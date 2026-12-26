import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
} from 'react'
import { useReducedMotion } from 'motion/react'
import './split-flap-text.css'

export type SplitFlapTextProps = HTMLAttributes<HTMLDivElement> & {
  words?: string[]
  text?: string
  flipDuration?: number
  stagger?: number
  cycleDelay?: number
  charset?: 'alpha' | 'alphanumeric' | 'numeric' | (string & {})
  flipsPerChar?: number
  tileColor?: string
  textColor?: string
  tileRadius?: number | string
  gap?: number | string
  fontSize?: number | string
  loop?: boolean
  padTo?: number
  align?: 'left' | 'center' | 'right'
  intro?: boolean
  glare?: number
  depth?: number
  order?: 'left' | 'right' | 'center' | 'random'
  tileStyle?: 'board' | 'minimal'
}

type Tile = { current: string; next: string; flipping: boolean; tick: number }
type Plan = {
  index: number
  from: string
  target: string
  sequence: string[]
  start: number
  step: number
  done: boolean
}

const CHARSETS: Record<string, string> = {
  alpha: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  alphanumeric: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  numeric: '0123456789',
}
const toUnit = (value: number | string) => (typeof value === 'number' ? `${value}px` : value)
const toGlyph = (char: string) => (char === ' ' ? '\u00a0' : char)
const clamp = (value: number) => Math.min(1, Math.max(0, Number(value) || 0))

function shuffledIndices(count: number) {
  const indices = Array.from({ length: count }, (_, index) => index)
  for (let index = indices.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(Math.random() * (index + 1))
    const current = indices[index]
    const selected = indices[swapWith]
    if (current === undefined || selected === undefined) continue
    indices[index] = selected
    indices[swapWith] = current
  }
  return indices
}

function normalize(phrase: string, width: number, align: 'left' | 'center' | 'right') {
  const safe = phrase.slice(0, width)
  if (align === 'right') return safe.padStart(width, ' ')
  if (align === 'center')
    return safe
      .padStart(safe.length + Math.floor((width - safe.length) / 2), ' ')
      .padEnd(width, ' ')
  return safe.padEnd(width, ' ')
}

function sample(charset: string) {
  return charset.charAt(Math.floor(Math.random() * charset.length)) || ' '
}

function sequence(target: string, flips: number, charset: string) {
  return [...Array.from({ length: flips }, () => sample(charset)), target]
}

function cascade(
  index: number,
  width: number,
  order: NonNullable<SplitFlapTextProps['order']>,
  random: number[] | null,
) {
  if (order === 'right') return width - 1 - index
  if (order === 'center') return Math.floor(Math.abs(index - (width - 1) / 2))
  if (order === 'random' && random) return random[index] ?? index
  return index
}

export default function SplitFlapText({
  words = ['LAUNCH READY', 'SYNC ONLINE', 'SIGNAL LIVE'],
  text,
  flipDuration = 0.12,
  stagger = 0.06,
  cycleDelay = 2400,
  charset = 'alphanumeric',
  flipsPerChar = 8,
  tileColor = '#111820',
  textColor = '#f1f5f7',
  tileRadius = 8,
  gap = 6,
  fontSize = 52,
  loop = true,
  padTo = 12,
  align = 'left',
  intro = true,
  glare = 0,
  depth = 0.5,
  order = 'left',
  tileStyle = 'board',
  className = '',
  style = {},
  ...props
}: SplitFlapTextProps) {
  const reducedMotion = useReducedMotion() ?? false
  const frame = useRef<number | null>(null)
  const shown = useRef<string | null>(null)
  const index = useRef(0)
  const phrasesKey = typeof text === 'string' ? text : words.join('\u001f')
  const phrases = useMemo(() => phrasesKey.split('\u001f'), [phrasesKey])
  const width = useMemo(
    () => Math.max(1, padTo, ...phrases.map((phrase) => phrase.length)),
    [padTo, phrases],
  )
  const normalized = useMemo(
    () => phrases.map((phrase) => normalize(phrase, width, align)),
    [phrases, width, align],
  )
  const [tiles, setTiles] = useState<Tile[]>(() =>
    Array.from(intro ? ' '.repeat(width) : (normalized[0] ?? ''), (char) => ({
      current: char,
      next: char,
      flipping: false,
      tick: 0,
    })),
  )
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const stopFrame = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = null
    }

    const animateTo = (target: string) => {
      const source = normalize(shown.current ?? target, target.length, align)
      const glyphs = CHARSETS[charset] ?? charset
      const shuffled =
        order === 'random'
          ? shuffledIndices(target.length)
          : null
      const plans: Plan[] = reducedMotion ? [] : []
      if (!reducedMotion) {
        for (let charIndex = 0; charIndex < target.length; charIndex += 1) {
          if (source[charIndex] === target[charIndex]) continue
          plans.push({
            index: charIndex,
            from: source[charIndex] ?? ' ',
            target: target[charIndex] ?? ' ',
            sequence: sequence(
              target[charIndex] ?? ' ',
              Math.max(0, Math.floor(flipsPerChar)),
              glyphs,
            ),
            start: cascade(charIndex, target.length, order, shuffled) * Math.max(0, stagger) * 1000,
            step: -1,
            done: false,
          })
        }
      }
      stopFrame()
      shown.current = target
      if (plans.length === 0) {
        setTiles(
          Array.from(target, (char) => ({ current: char, next: char, flipping: false, tick: 0 })),
        )
        return 0
      }

      setTiles(
        Array.from(source, (char) => ({ current: char, next: char, flipping: false, tick: 0 })),
      )
      const duration = Math.max(
        ...plans.map((plan) => plan.start + plan.sequence.length * flipDuration * 1000),
      )
      const startedAt = performance.now()
      const tick = (now: number) => {
        if (cancelled) return
        const elapsed = now - startedAt
        const updates: Array<{ index: number; current: string; next: string; done: boolean }> = []
        let running = false

        plans.forEach((plan) => {
          const local = elapsed - plan.start
          if (local < 0) {
            running = true
            return
          }
          const step = Math.floor(local / (Math.max(0.04, flipDuration) * 1000))
          if (step < plan.sequence.length) {
            running = true
            if (step !== plan.step) {
              plan.step = step
              updates.push({
                index: plan.index,
                current: step === 0 ? plan.from : (plan.sequence[step - 1] ?? plan.from),
                next: plan.sequence[step] ?? plan.target,
                done: false,
              })
            }
          } else if (!plan.done) {
            plan.done = true
            updates.push({ index: plan.index, current: plan.target, next: plan.target, done: true })
          }
        })

        if (updates.length)
          setTiles((previous) =>
            previous.map((tile, tileIndex) => {
              const update = updates.find((item) => item.index === tileIndex)
              return update
                ? {
                    current: update.current,
                    next: update.next,
                    flipping: !update.done,
                    tick: tile.tick + 1,
                  }
                : tile
            }),
          )
        frame.current = running ? requestAnimationFrame(tick) : null
      }
      frame.current = requestAnimationFrame(tick)
      return duration
    }

    const show = (nextIndex: number) => {
      index.current = nextIndex
      setActiveIndex(nextIndex)
      return animateTo(normalized[nextIndex] ?? normalized[0] ?? '')
    }

    const schedule = (delay: number) => {
      timer = setTimeout(() => {
        if (cancelled) return
        if (document.hidden) {
          schedule(cycleDelay)
          return
        }
        const next = index.current + 1
        if (next >= normalized.length && !loop) return
        schedule(cycleDelay + show(next % normalized.length))
      }, delay)
    }

    const first = normalized[0] ?? ''
    let startDuration = 0
    if (shown.current === null) {
      shown.current = intro ? ' '.repeat(width) : first
      if (intro) startDuration = animateTo(first)
    } else {
      startDuration = show(index.current)
    }
    if (normalized.length > 1) schedule(cycleDelay + startDuration)

    return () => {
      cancelled = true
      clearTimeout(timer)
      stopFrame()
    }
  }, [
    normalized,
    width,
    align,
    charset,
    cycleDelay,
    flipDuration,
    flipsPerChar,
    intro,
    loop,
    order,
    reducedMotion,
    stagger,
  ])

  const label = String(phrases[activeIndex] ?? phrases[0] ?? '').trim()
  const level = clamp(depth)
  const minimal = tileStyle === 'minimal'
  const componentStyle: CSSProperties & Record<string, string | number | undefined> = {
    '--split-flap-tile-color': tileColor,
    '--split-flap-text-color': textColor,
    '--split-flap-radius': toUnit(tileRadius),
    '--split-flap-gap': toUnit(gap),
    '--split-flap-font-size': toUnit(fontSize),
    '--split-flap-flip-duration': `${Math.max(0.04, flipDuration)}s`,
    '--split-flap-glare': clamp(glare) * 0.55,
    '--split-flap-depth': level,
    ...style,
  }

  return (
    <div
      className={`split-flap-text${minimal ? ' split-flap-text--minimal' : ''}${glare > 0 ? ' split-flap-text--glare' : ''} ${className}`}
      style={componentStyle}
      {...props}
    >
      <span className="sr-only">{label}</span>
      {tiles.map((tile, tileIndex) => (
        <span
          className={`split-flap-text__tile${tile.flipping ? ' is-flipping' : ''}`}
          aria-hidden="true"
          key={`${tileIndex}-${tiles.length}`}
        >
          <span
            className="split-flap-text__half split-flap-text__half--top"
            key={`top-${tile.tick}`}
          >
            <span className="split-flap-text__char">
              {toGlyph(tile.flipping ? tile.next : tile.current)}
            </span>
          </span>
          <span
            className="split-flap-text__half split-flap-text__half--bottom"
            key={`bottom-${tile.tick}`}
          >
            <span className="split-flap-text__char">{toGlyph(tile.current)}</span>
          </span>
          {tile.flipping && (
            <>
              <span
                className="split-flap-text__flap split-flap-text__flap--front"
                key={`front-${tileIndex}-${tile.tick}`}
              >
                <span className="split-flap-text__char">{toGlyph(tile.current)}</span>
              </span>
              <span
                className="split-flap-text__flap split-flap-text__flap--back"
                key={`back-${tileIndex}-${tile.tick}`}
              >
                <span className="split-flap-text__char">{toGlyph(tile.next)}</span>
              </span>
            </>
          )}
        </span>
      ))}
    </div>
  )
}
