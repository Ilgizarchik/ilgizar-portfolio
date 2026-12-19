'use client'

import { useRef, useState, type PointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play, Rotate3D } from 'lucide-react'
import { AssistantPortrait } from './AssistantPortrait'

type Props = { alt: string; badge: string; ru: boolean }

export function HeroPortrait({ alt, badge, ru }: Props) {
  const [back, setBack] = useState(false)
  const [mounted, setMounted] = useState(false)
  const prefersReduced = useReducedMotion()
  const [paused, setPaused] = useState<boolean | null>(null)
  const reduced = paused ?? !!prefersReduced
  const motionLabel = reduced ? (ru ? 'Включить анимацию' : 'Play animation') : (ru ? 'Остановить анимацию' : 'Pause animation')
  const origin = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const avatar = ru ? 'Цифровой портрет' : 'Digital portrait'
  const hint = back
    ? (ru ? 'Проведите влево или нажмите, чтобы вернуть фото' : 'Swipe left or click for the photo')
    : (ru ? 'Наведите курсор, нажмите или проведите вправо, чтобы увидеть аватар' : 'Hover, click or swipe right for the avatar')

  function flip(next: boolean) {
    if (next) setMounted(true)
    setBack(next)
  }

  function start(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary) return
    origin.current = { x: e.clientX, y: e.clientY }
    swiped.current = false
  }

  function move(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || !e.buttons) return
    if (!origin.current) return start(e)
    const dx = e.clientX - origin.current.x
    const dy = e.clientY - origin.current.y
    if (Math.abs(dx) < Math.max(20, e.currentTarget.offsetWidth * .28) || Math.abs(dx) <= Math.abs(dy)) return
    origin.current = { x: e.clientX, y: e.clientY }
    swiped.current = true
    flip(dx > 0)
  }

  return <div className="relative size-18 sm:size-24 lg:h-[300px] lg:w-[248px]"
    onPointerEnter={e=>{if (e.pointerType === 'mouse') flip(true)}}
    onPointerLeave={e=>{
      if (e.pointerType === 'mouse') flip(false)
      origin.current = null
    }}>
    <button type="button" aria-label={alt + '. ' + hint}
    className="relative block size-full cursor-pointer touch-pan-y select-none rounded-full focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-4 lg:rounded-2xl"
    style={{ perspective: 950 }}
    onPointerDown={start} onPointerMove={move}
    onPointerCancel={()=>{origin.current = null}}
    onClick={e=>{if (!swiped.current || e.detail === 0) flip(!back)}}
    onKeyDown={e=>{
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        flip(e.key === 'ArrowRight')
      }
    }}>
    <span className="pointer-events-none absolute inset-0 rounded-[inherit] transition-transform duration-600 ease-in-out motion-reduce:duration-150"
      style={{ transformStyle: 'preserve-3d', transform: back ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      onTransitionEnd={e=>{if (e.target === e.currentTarget && !back) setMounted(false)}}>
      <span className="absolute inset-0 overflow-hidden rounded-[inherit] border border-white/10 backface-hidden">
        <img src="/ilgizar-portfolio-photo.webp" alt={alt} draggable={false}
          className="size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105" />
        <span className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/15" />
      </span>
      <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-[inherit] border border-amber-300/25 bg-[#0c1424] backface-hidden lg:pb-7"
        style={{ transform: 'rotateY(180deg)' }}>
        {mounted && <AssistantPortrait hero reduced={reduced} />}
      </span>
    </span>
    <span className="pointer-events-none absolute bottom-3 left-3 right-3 hidden items-center justify-between rounded-xl border border-white/10 bg-slate-950/75 px-3 py-1.5 text-[11px] font-semibold text-slate-100 backdrop-blur-md lg:flex">
      {back ? avatar : badge}
      <Rotate3D size={15} className="text-amber-300" aria-hidden />
    </span>
    </button>
    {back && <button type="button" aria-label={motionLabel} title={motionLabel}
      onClick={()=>setPaused(!reduced)}
      className="absolute right-0 top-0 grid size-7 cursor-pointer place-items-center rounded-full border border-white/15 bg-slate-950/85 text-amber-300 hover:bg-slate-800 lg:right-3 lg:top-3 lg:size-8">
      {reduced ? <Play size={14} /> : <Pause size={14} />}
    </button>}
  </div>
}
