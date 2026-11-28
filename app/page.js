'use client'
import { useEffect, useState } from 'react'
import Snowfall from '../components/Snowfall'

const WISHES = [
  'Chúc bạn một Giáng Sinh an lành, ấm áp bên gia đình và người thương! 🎄',
  'Merry Christmas! Chúc bạn năm mới nhiều sức khỏe, may mắn và code không bug! ✨',
  'Chúc bạn nhận được thật nhiều quà, nhiều niềm vui và một mùa lễ đáng nhớ! 🎁',
  'Giáng Sinh vui vẻ! Mong mọi điều ước của bạn đều thành hiện thực! 🌟',
]

function getCountdown() {
  const now = new Date()
  let year = now.getFullYear()
  let xmas = new Date(year, 11, 25)
  if (now > new Date(year, 11, 26)) xmas = new Date(year + 1, 11, 25)
  const diff = xmas - now
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor(diff / 3600000) % 24,
    m: Math.floor(diff / 60000) % 60,
    s: Math.floor(diff / 1000) % 60,
  }
}

export default function Home() {
  const [time, setTime] = useState(getCountdown())
  const [name, setName] = useState('')
  const [wish, setWish] = useState(WISHES[0])

  useEffect(() => {
    const id = setInterval(() => setTime(getCountdown()), 1000)
    return () => clearInterval(id)
  }, [])

  const randomWish = () => setWish(WISHES[Math.floor(Math.random() * WISHES.length)])
  const share = async () => {
    const text = `${wish} ${name ? `- Gửi tới ${name}` : ''}`
    if (navigator.share) await navigator.share({ title: 'Merry Christmas', text })
    else { await navigator.clipboard.writeText(text); alert('Đã copy lời chúc!') }
  }

  return (
    <main className="hero">
      <Snowfall />
      <div className="lights">{Array.from({length:12}).map((_,i)=><span key={i}/>)}</div>
      <div className="tree">🎄</div>
      <h1>Merry Christmas<br/>Chúc Mừng Giáng Sinh</h1>
      <p className="subtitle">Một trang web nhỏ xinh làm bằng Next.js — có tuyết rơi, đếm ngược tới Noel và tạo thiệp chúc để gửi cho bạn bè.</p>

      <div className="countdown">
        <div><b>{time.d}</b><small>Ngày</small></div>
        <div><b>{time.h}</b><small>Giờ</small></div>
        <div><b>{time.m}</b><small>Phút</small></div>
        <div><b>{time.s}</b><small>Giây</small></div>
      </div>

      <section className="card">
        <h2>🎁 Tạo thiệp chúc của bạn</h2>
        <p>Nhập tên người nhận, bấm random lời chúc rồi chia sẻ nhé.</p>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Tên người nhận, ví dụ: Tr" />
        <div className="wish"><strong>{name ? `Gửi ${name}: ` : ''}</strong>{wish}</div>
        <div className="buttons">
          <button className="primary" onClick={randomWish}>🔀 Lời chúc khác</button>
          <button className="secondary" onClick={share}>📤 Chia sẻ / Copy</button>
        </div>
      </section>

      <footer>Made with ❤️ by Tr • Next.js + Vercel • 2026</footer>
    </main>
  )
}
