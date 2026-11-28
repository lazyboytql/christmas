'use client'
import { useEffect, useRef } from 'react'

export default function Snowfall() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const flakes = Array.from({ length: 180 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 3 + 1,
      s: Math.random() * 1.2 + 0.4,
      drift: Math.random() * 1 - 0.5,
    }))
    const resize = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight }
    resize(); addEventListener('resize', resize)
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      flakes.forEach(f => {
        f.y += f.s; f.x += f.drift
        if (f.y > h) { f.y = -5; f.x = Math.random() * w }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill()
      })
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="snow" />
}
