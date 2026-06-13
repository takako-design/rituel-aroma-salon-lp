'use client'

import { useEffect, useState } from 'react'

export function StickyCta() {
  const [show, setShow] = useState(false)
  const [reservationVisible, setReservationVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reservation = document.getElementById('reservation')
    if (!reservation) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setReservationVisible(entry.isIntersecting)
      },
      { threshold: 0.18 },
    )

    observer.observe(reservation)
    return () => observer.disconnect()
  }, [])

  const visible = show && !reservationVisible

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-all duration-500 lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <div className="flex items-center gap-3 rounded-[1.15rem] border border-gold/30 bg-ivory/95 px-3.5 py-2.5 shadow-[0_-8px_30px_-12px_rgba(122,98,88,0.45)] backdrop-blur-md">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-serif text-[0.7rem] uppercase tracking-[0.2em] text-gold">
            Rituel
          </p>
          <p className="truncate text-xs text-charcoal">AROMA SALON</p>
        </div>
        <a
          href="#reservation"
          className="inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full bg-gold px-5 py-3 text-sm tracking-wide text-cream shadow-md transition-colors hover:bg-gold/90"
        >
          初回体験を予約する
          <span>&rsaquo;</span>
        </a>
      </div>
    </div>
  )
}
