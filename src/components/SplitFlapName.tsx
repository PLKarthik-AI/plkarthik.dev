import { useEffect, useState, useRef } from 'react'
import './SplitFlapName.css'

// Characters cycled through during the flap animation
const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

interface TileProps {
  current: string   // letter currently shown (settled)
  next: string      // letter to land on after flip
  flip: boolean     // trigger the flip animation
}

function Tile({ current, next, flip }: TileProps) {
  // key changes on every flip so React remounts → restarts CSS animation
  const [key, setKey] = useState(0)
  const prevFlip = useRef(false)

  useEffect(() => {
    if (flip && !prevFlip.current) setKey(k => k + 1)
    prevFlip.current = flip
  }, [flip])

  const top    = flip ? current : next
  const bottom = flip ? current : next

  return (
    <div className="sfn-tile">
      {/* static top half – shows the settled letter */}
      <div className="sfn-half sfn-half--top">
        <div className="sfn-char">{next}</div>
      </div>
      {/* static bottom half */}
      <div className="sfn-half sfn-half--bottom">
        <div className="sfn-char">{next}</div>
      </div>

      {/* animated front flap (folds down from top) */}
      <div className="sfn-flap sfn-flap--front" key={`f-${key}`}>
        <div className="sfn-char">{top}</div>
      </div>
      {/* animated back flap (unfolds from bottom) */}
      <div className="sfn-flap sfn-flap--back" key={`b-${key}`}>
        <div className="sfn-char">{bottom}</div>
      </div>
    </div>
  )
}

interface SplitFlapNameProps {
  name: string
  /** delay before animation starts (ms) */
  startDelay?: number
  /** time between each character step (ms) */
  stepInterval?: number
  /** how many random frames each letter scrambles through */
  scrambleSteps?: number
  /** CSS font-size value e.g. "inherit" or "64px" */
  fontSize?: string
}

export default function SplitFlapName({
  name,
  startDelay   = 400,
  stepInterval = 55,
  scrambleSteps = 8,
  fontSize = 'inherit',
}: SplitFlapNameProps) {
  const letters = name.toUpperCase().split('')

  // For each non-space character we track: displayed char + whether it's flipping
  type CharState = { char: string; flip: boolean }

  const [chars, setChars] = useState<CharState[]>(() =>
    letters.map(l => ({ char: l === ' ' ? ' ' : CHARSET[0], flip: false }))
  )

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    letters.forEach((target, idx) => {
      if (target === ' ') return   // skip spaces

      const targetUpper = target.toUpperCase()

      // stagger each letter
      for (let step = 0; step <= scrambleSteps; step++) {
        const delay = startDelay + idx * stepInterval * (scrambleSteps + 1) + step * stepInterval

        timers.push(setTimeout(() => {
          const nextChar =
            step < scrambleSteps
              ? CHARSET[Math.floor(Math.random() * CHARSET.length)]  // random scramble
              : targetUpper                                             // final letter

          setChars(prev => {
            const copy = [...prev]
            copy[idx] = { char: nextChar, flip: true }
            return copy
          })

          // turn off flip flag shortly after so the tile looks settled
          timers.push(setTimeout(() => {
            setChars(prev => {
              const copy = [...prev]
              copy[idx] = { ...copy[idx], flip: false }
              return copy
            })
          }, 160))
        }, delay))
      }
    })

    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name])

  return (
    <span
      className="sfn-text"
      style={{ '--sfn-font-size': fontSize } as React.CSSProperties}
    >
      {letters.map((letter, i) =>
        letter === ' ' ? (
          <span key={i} className="sfn-space" />
        ) : (
          <Tile
            key={i}
            current={chars[i]?.char ?? letter.toUpperCase()}
            next={chars[i]?.char ?? letter.toUpperCase()}
            flip={chars[i]?.flip ?? false}
          />
        )
      )}
    </span>
  )
}
