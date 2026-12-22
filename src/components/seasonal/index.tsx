'use client'

import { useEffect, useRef, useState } from 'react'
import { Snowflake } from 'lucide-react'
import type { useWinter } from './useWinter'
import './winter.css'

export { useWinter } from './useWinter'

export function WinterToggle({ winter, lang }: { winter: ReturnType<typeof useWinter>, lang: string }) {
  if (!winter.available) return null
  const label = lang === 'ru' ? 'Новогоднее настроение' : 'Holiday decorations'
  return <button type="button" className="winter-switch" aria-label={label} title={label}
    aria-pressed={winter.active} onClick={winter.toggle}><Snowflake size={18}/></button>
}

export function Hat() {
  return <svg aria-hidden="true" className="winter-hat" viewBox="0 0 42 32">
    <path fill="#ba182c" d="M4 23 Q9 -4 23 3 Q32 5 38 16 L32 18 26 13 34 24Z"/>
    <path fill="#ff4550" d="M5 22 Q12 -3 23 4 Q16 6 21 21Z"/>
    <path fill="#dbeafe" d="M2 23 Q14 16 34 21 Q40 23 36 30 Q18 26 4 31 Q0 30 2 23"/>
    <path fill="white" d="M2 23 Q16 15 35 21 L36 26 Q21 22 2 28Z"/>
    <circle cx="36" cy="17" r="5.6" fill="white"/>
  </svg>
}

const lights = ['#ffc45c','#fff0bc','#86dafa','#ffd381','#73dfc1','#ffbc47']
const SEGMENT_WIDTH = 200
export function Garland() {
  const wireRef = useRef<HTMLDivElement>(null)
  const [segments, setSegments] = useState(() =>
    typeof window !== 'undefined' ? Math.max(1, Math.ceil(window.innerWidth / SEGMENT_WIDTH)) : 12,
  )

  useEffect(() => {
    const el = wireRef.current
    if (!el) return

    const update = (width: number) => {
      const next = Math.max(1, Math.ceil(width / SEGMENT_WIDTH))
      setSegments((prev) => (prev === next ? prev : next))
    }

    update(el.clientWidth || window.innerWidth)

    const onResize = () => update(el.clientWidth || window.innerWidth)
    window.addEventListener('resize', onResize)

    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver((entries) => {
        const entry = entries[0]
        if (entry) update(entry.contentRect.width || el.clientWidth || window.innerWidth)
      })
      observer.observe(el)
    }

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <div ref={wireRef} aria-hidden="true" className="winter-wire">
    {Array.from({length: segments}, (_, i) =>
      <svg key={i} width={SEGMENT_WIDTH} height="28" viewBox="0 0 200 28">
        <path d="M0 1 Q100 28 200 1" stroke="#847455" fill="none"/>
        {lights.map((color,j) => {
          const t = (j+.5)/6
          return <g key={j} transform={`translate(${200*t} ${1+54*t*(1-t)}) rotate(${(t-.5)*36})`}>
            <path d="M0 0v4" stroke="#9a875e" strokeWidth="3"/>
            <ellipse cy="6" rx="2.2" ry="3.6" fill={color} className="winter-light"
              style={{color, animationDelay: -(i*1.3+j*.8)+'s'}}/>
          </g>
        })}
      </svg>)}
  </div>
}

export function Snow() {
  return <div aria-hidden="true" className="winter-snow">
    {Array.from({length: 88}, (_, i) => {
      const size = [2,3,2,4,2,5,3][i%7]
      const duration = 34-size*4+i%5
      return <i key={i} style={{left: (i*61.803)%100+'%', width:size, height:size,
        opacity: .18+(i%6)*.065, filter:size>3?'blur(1px)':undefined,
        animationDuration:duration+'s', animationDelay:-duration*((i*37)%89)/89+'s'}}/>
    })}
  </div>
}

export function NetworkTree() {
  const rows = Array.from({length: 8}, (_,r) =>
    Array.from({length:r+1}, (_,j) => [100+(j-r/2)*22, 32+r*18]))
  return <svg className="winter-tree" aria-hidden="true" viewBox="0 0 200 190">
    <path d="M100 7l4 12 13 1-10 7 3 12-10-7-10 7 3-12-10-7 13-1Z" fill="#ffcf62" className="winter-light" style={{color:'#ffb822'}}/>
    <path d="M100 158v17m-20 1h40" stroke="#ffce72" strokeWidth="2"/>
    {rows.map((row,r) => row.map(([x,y],j) => {
      const color = lights[(r*3+j*5)%6]
      return <g key={r+'-'+j}>
        <path d={`M${x} ${y}`+(j?'h-22h22':'')+(r<7?'l-11 18m22 0l-11 -18':'')}
          stroke="#77dfcd" strokeOpacity=".53" fill="none"/>
        <circle cx={x} cy={y} r={j%3===0?3:2} fill={color} className="winter-light"
          style={{color, animationDelay:-(r*.43+j*.2)+'s'}}/>
      </g>
    }))}
  </svg>
}
