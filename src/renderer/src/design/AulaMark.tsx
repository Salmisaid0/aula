import { useEffect, useRef, useState } from 'react'
import './enpoAiMark.css'

export type MarkState = 'idle' | 'thinking' | 'working' | 'done' | 'waiting' | 'paused' | 'offline'

interface MarkProps {
  size?: number
  state?: MarkState
  className?: string
  hover?: boolean
  label?: string
  draw?: boolean
  alive?: boolean
  boil?: boolean
}

/** ENPO AI mark: an open book with a small spark for the AI tutor. */
export function AulaMark({ size = 24, state = 'idle', className, label }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={['enpo-ai-mark', className].filter(Boolean).join(' ')}
      data-state={state}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ flexShrink: 0, overflow: 'visible' }}
    >
      <path d="M4.5 8.5c4.3-2.1 8.1-1.6 11.5 1.1v15c-3.4-2.7-7.2-3.2-11.5-1.1v-15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M27.5 8.5C23.2 6.4 19.4 6.9 16 9.6v15c3.4-2.7 7.2-3.2 11.5-1.1v-15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 12c2-.7 4-.5 5.8.4M8 16c2-.7 4-.5 5.8.4M24 12c-2-.7-4-.5-5.8.4M24 16c-2-.7-4-.5-5.8.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path className="enpo-ai-mark__spark" d="m23.5 2 1.1 3.1L28 6.2l-3.4 1.1-1.1 3.2-1.1-3.2L19 6.2l3.4-1.1L23.5 2Z" fill="var(--accent)" />
    </svg>
  )
}

/** Shows a short completed state after work finishes, then returns to the idle state. */
export function useMarkPhase(busy: boolean, { thinking = false, rest = 'idle', doneMs = 1300 }: { thinking?: boolean; rest?: MarkState; doneMs?: number } = {}): MarkState {
  const [done, setDone] = useState(false)
  const was = useRef(busy)
  useEffect(() => {
    if (was.current && !busy) {
      setDone(true)
      const id = setTimeout(() => setDone(false), doneMs)
      was.current = busy
      return () => clearTimeout(id)
    }
    was.current = busy
    if (busy) setDone(false)
    return undefined
  }, [busy, doneMs])
  if (busy) return thinking ? 'thinking' : 'working'
  return done ? 'done' : rest
}
