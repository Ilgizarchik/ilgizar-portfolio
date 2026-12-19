'use client'

import { type RefObject, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AssistantMark } from './AssistantMark'

let cloud: Promise<Uint8Array> | undefined
function loadCloud() {
  // Three bytes per point: horizontal position, vertical position, brightness.
  return cloud ??= fetch('/portrait-dots.bin').then(async response => {
    if (!response.ok) throw Error()
    const bytes = new Uint8Array(await response.arrayBuffer())
    if (!bytes.length || bytes.length % 3 !== 0) throw Error()
    return bytes
  }).catch(error => {
    cloud = undefined
    throw error
  })
}

type Props = {
  hero?: boolean
  lastInput?: RefObject<number>
  compact?: boolean
  busy?: boolean
  answering?: boolean
  answer?: number
}

function smooth(value: number) {
  const x = Math.min(1, Math.max(0, value))
  return x * x * (3 - 2 * x)
}

// Landmarks in the same coordinate system as the sampled portrait.
// Keep the iris still while the lids close over it.
function drawEyes(ctx: CanvasRenderingContext2D, scale: number, top: number, blink: number, compact: boolean, opacity: number, relaxed: boolean) {
  if (opacity <= 0) return
  for (const center of [102, 145]) {
    ctx.save()
    ctx.globalAlpha = opacity * .94
    ctx.translate(160 + (center - 124) * scale, top + 98 * scale)
    const unit = scale * (compact ? 1.08 : .93)
    ctx.scale(unit, unit)
    ctx.rotate(center === 102 ? .012 : -.012)
    const open = 1 - blink
    ctx.beginPath()
    ctx.moveTo(-10, 1)
    ctx.quadraticCurveTo(0, 1 - (relaxed ? 5.55 : 7.9) * open, 10, 1)
    ctx.quadraticCurveTo(0, 1 + (relaxed ? 3.8 : 4.5) * open, -10, 1)
    ctx.closePath()
    ctx.lineWidth = .85
    ctx.strokeStyle = '#0c1424'
    ctx.stroke()
    ctx.clip()
    // Shade the corners and the area under the upper lid.
    const shade = ctx.createRadialGradient(0, 3, 3, 0, 3, 10)
    shade.addColorStop(0, relaxed ? '#806e55' : compact ? '#b59a6a' : '#99835c')
    shade.addColorStop(1, '#403728')
    ctx.fillStyle = shade
    ctx.fill()
    ctx.beginPath()
    ctx.arc(0, .35, 4.45, 0, Math.PI * 2)
    ctx.fillStyle = '#191b22'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(0, 0, 3.35, .36, 2.8)
    ctx.lineWidth = .85
    ctx.strokeStyle = '#55422f'
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(1.2, -.65, relaxed ? .68 : compact ? 1.1 : .9, 0, Math.PI * 2)
    ctx.fillStyle = relaxed ? '#ad916b' : '#c2a371'
    ctx.fill()
    ctx.restore()
  }
}

export function AssistantPortrait({ hero = false, compact = false, lastInput, busy, answering, answer = 0 }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const activity = useRef({ busy, answering, changed: 0, speech: -Infinity })
  const lastAnswer = useRef(answer)

  useEffect(() => {
    const now = performance.now()
    const previous = activity.current
    activity.current = {
      busy, answering, changed: now,
      speech: answer !== lastAnswer.current ? now : busy && !answering ? -Infinity : previous.speech,
    }
    lastAnswer.current = answer
  }, [busy, answering, answer])

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) { setFailed(true); return }
    // Local coordinates keep the interaction independent of the displayed avatar size.
    let pointerX = -1000, pointerY = -1000
    function track(event: PointerEvent) {
      if (!event.isPrimary) return
      const rect = (event.currentTarget as HTMLCanvasElement).getBoundingClientRect()
      if (rect.width < 1 || rect.height < 1) return
      pointerX = (event.clientX - rect.left) * surface!.width / rect.width
      pointerY = (event.clientY - rect.top) * surface!.height / rect.height
    }
    function release() { pointerX = pointerY = -1000 }
    surface.addEventListener('pointermove', track)
    surface.addEventListener('pointerdown', track)
    surface.addEventListener('pointerleave', release)
    surface.addEventListener('pointercancel', release)
    surface.addEventListener('pointerup', release)
    window.addEventListener('blur', release)
    let stopped = false
    let frame = 0
    loadCloud().then(points => {
      if (stopped) return
      const size = 320
      const image = ctx.createImageData(size, size)
      const pixels = new Uint32Array(image.data.buffer)
      const start = performance.now()
      // Coordinates in the packed portrait, before scaling to the two avatar sizes.
      const eyelids = new Float32Array(points.length / 3)
      // Let grains escape from the silhouette while preserving facial landmarks.
      const freedom = new Float32Array(eyelids.length)
      const directionX = new Float32Array(eyelids.length)
      const directionY = new Float32Array(eyelids.length)
      const browLift = new Float32Array(eyelids.length)
      const lips = new Float32Array(eyelids.length)
      const eyeGlow = hero ? new Float32Array(eyelids.length) : undefined
      for (let i = 0; i < points.length; i += 3) {
        const x = points[i], y = points[i + 1]
        const rim = Math.hypot((x - 124) / 55, (y - 95) / 91)
        freedom[i / 3] = smooth((rim - .68) / .32)
        directionX[i / 3] = Math.sin(i * 2.39996)
        directionY[i / 3] = Math.cos(i * 2.39996)
        const eyeX = Math.min(Math.abs(x - 102), Math.abs(x - 145))
        if (eyeGlow) eyeGlow[i / 3] = smooth((17 - eyeX) / 10) * smooth((10 - Math.abs(y - 98)) / 6)
        eyelids[i / 3] = smooth((13 - eyeX) / 6) * smooth((8 - Math.abs(y - 98)) / 4)
        // Ease the inward slope of the brows without shifting the eyelids.
        browLift[i / 3] = 3.2 * smooth((24 - Math.abs(x - 124)) / 17) * smooth((12 - Math.abs(y - 88)) / 8)
        const mouth = smooth((19 - Math.abs(x - 124)) / 11) * smooth((17 - Math.abs(y - 150)) / 10)
        lips[i / 3] = mouth * (y < 150 ? -2 : 5)
      }
      // Each grain retains its displacement for a short trail behind the pointer.
      const offsetX = new Float32Array(eyelids.length)
      const offsetY = new Float32Array(eyelids.length)
      const reach = compact ? 65 : 48
      let nextBlink = start + 4000 + Math.random() * 3000
      let last = -Infinity
      function draw(now: number) {
        if (stopped) return
        const elapsed = now - start
        const assembling = !compact && elapsed < 1500
        frame = requestAnimationFrame(draw)
        if (now - last < (assembling ? 30 : 40)) return
        const dt = Math.min(80, now - last)
        const push = 1 - Math.exp(-dt / 58)
        const settle = 1 - Math.exp(-dt / 180)
        last = now
        pixels.fill(0)
        const state = activity.current
        const thinking = state.busy && !state.answering
        const typing = state.busy ? 0 : smooth((950 - (now - (lastInput?.current ?? -Infinity))) / 480)
        const speakingTime = now - state.speech
        const speechEnd = Math.max(state.changed, state.speech + 800)
        const speaking = thinking || !Number.isFinite(speakingTime) ? 0 :
          smooth(speakingTime / 110) * (state.answering ? 1 : smooth((speechEnd + 240 - now) / 240))
        const jaw = speaking ? speaking * (.5 + .31 * Math.sin(speakingTime / 47) + .19 * Math.sin(speakingTime / 29)) : 0
        const sweep = thinking ? ((now - state.changed) % 1200) / 900 - .15 :
          speakingTime / 1100
        if (now > nextBlink + 210) nextBlink = now + 4000 + Math.random() * 3000
        const blink = smooth((now - nextBlink) / 85) * smooth((nextBlink + 210 - now) / 125)
        const beat = thinking ? Math.sin(elapsed / 220) : typing * Math.sin(elapsed / 135)
        const scale = (compact ? 1.78 : 1.47) * (1 + .014 * beat)
        const time = elapsed / 1000
        const wind = (compact ? .42 : 1) * (1 + typing * .32)
        const front = (time * 69) % 330 - 65
        const top = (compact ? 158 : 145) - 98 * scale
        for (let i = 0; i < points.length; i += 3) {
          const y = points[i + 1]
          const index = i / 3
          const x = points[i] - 124
          const phase = index * 2.39996
          const edge = freedom[index]
          const ripple = wind * smooth(1 - Math.abs(y + .48 * x - front) / 33)
          const flutter = Math.sin(time * 2.6 + y * .065 + x * .027)
          // Stagger the gusts, so some grains are always settling back.
          const gust = edge * wind * smooth((flutter + .4) / 1.4)
          const lift = index % 4 === 0 ? gust * (12 + index % 41) : 0
          const across = wind * (.48 + 2.7 * edge) * flutter + ripple * (1 + edge * 3)
          const driftX = across + lift * (x / 81 + .48 * Math.sin(time * 3 + phase))
          const driftY = -.9 * lift + (.5 + edge * 3) * wind * Math.cos(time * 2.2 + x * .06 + y * .02)
          const detail = 1 - Math.max(eyelids[index], Math.abs(lips[index]) / 5)
          const scatter = assembling ? Math.min(1, Math.max(0, 1 - (elapsed - y * 1.65) / 1080)) ** 3 : 0
          const radius = scatter * (60 + i % 177)
          const shimmer = Math.sin(phase + time * (2.1 + edge * 2))
          const lid = blink * eyelids[i / 3]
          const faceY = y - browLift[index] + (99 - y) * lid + jaw * lips[i / 3]
          const baseX = 160 + x * scale + directionX[index] * (radius + .76) + (driftX + shimmer * (.65 + gust * 3)) * detail
          const baseY = top + faceY * scale + directionY[index] * (radius + .76) + driftY * detail
          const dx = baseX - pointerX, dy = baseY - pointerY
          const weight = Math.max(0, 1 - (dx * dx + dy * dy) / (reach * reach))
          const force = weight * weight * detail * (1 - scatter) * (compact ? .35 : .58 + edge * .48)
          const response = weight > 0 ? push : settle
          offsetX[index] += (force * (dx - dy * .4 + directionX[index] * 13) - offsetX[index]) * response
          offsetY[index] += (force * (dy + dx * .4 + directionY[index] * 13) - offsetY[index]) * response
          const xPos = Math.floor(baseX + offsetX[index])
          const yPos = Math.floor(baseY + offsetY[index])
          if (xPos < 0 || xPos >= size - 1 || yPos < 0 || yPos >= size - 1) continue
          const light = Math.max(0, 1 - Math.abs(y / 255 - sweep) * 6, ripple * .35, gust * .6, weight * weight * .19 * detail)
          const contrast = (1 - .45 * eyelids[index] + .09 * Math.abs(lips[index])) * (1 - .17 * (eyeGlow?.[index] ?? 0))
          const alpha = Math.min(255, contrast * points[i + 2] * (1.22 + .27 * beat + .2 * typing - .65 * lid + shimmer * .32 + light * 2) * (1 - scatter * .8))
          const k = yPos * size + xPos
          const gold = light > .45 ? 0xdffaff : 0x61cbff + (Math.round(weight * weight * detail * 45) << 16)
          pixels[k] = (alpha << 24) | gold
          if (lift > 5 && index % 12 === 0) {
            const tail = Math.round(lift * .09)
            for (let j = 1; j <= tail && yPos + j < size; j++) {
              const trail = k + j * size - Math.round(j * driftX / lift)
              pixels[trail] ||= ((alpha * .54 * (1 - j / (tail + 1))) << 24) | gold
            }
          }
          const halo = ((alpha * (compact ? .94 : .38)) << 24) | gold
          pixels[k + 1] ||= halo
          pixels[k + size] ||= halo
          if (compact || light > .2) pixels[k + size + 1] ||= halo
        }
        ctx!.putImageData(image, 0, 0)
        drawEyes(ctx!, scale, top, blink, compact, assembling ? smooth((elapsed - 790) / 420) : 1, hero)
      }
      draw(start)
    }).catch(() => { if (!stopped) setFailed(true) })
    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      surface.removeEventListener('pointermove', track)
      surface.removeEventListener('pointerdown', track)
      surface.removeEventListener('pointerleave', release)
      surface.removeEventListener('pointercancel', release)
      surface.removeEventListener('pointerup', release)
      window.removeEventListener('blur', release)
    }
  }, [compact, hero, lastInput])

  return <motion.span aria-hidden layoutId={hero ? undefined : 'assistant-portrait'}
    transition={{ duration: .48, ease: [.22, 1, .36, 1] }}
    className={hero ? 'w-full aspect-square' : compact ? 'relative z-10 size-14 shrink-0' : 'block mx-auto size-[clamp(96px,20dvh,154px)] max-[400px]:size-[clamp(90px,16dvh,120px)]'}>
    {failed ? <span className="grid h-full place-items-center"><AssistantMark /></span> :
      <canvas ref={canvas} width={320} height={320}
        className="pointer-events-auto size-full mask-b-from-87% mask-b-to-100%"
        style={{ filter: compact ? 'drop-shadow(0 0 3px #ffb52655)' : 'drop-shadow(0 0 7px #ffb5262b)' }} />}
  </motion.span>
}
