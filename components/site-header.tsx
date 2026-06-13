'use client'

import { useEffect, useState } from 'react'
import { BrandMark } from './brand'

const NAV = [
  { label: 'コンセプト', href: '#concept' },
  { label: 'メニュー', href: '#menu' },
  { label: '空間', href: '#space' },
  { label: 'ご来店の流れ', href: '#flow' },
  { label: 'よくあるご質問', href: '#faq' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'bg-ivory/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-10 md:py-5">
        <a href="#top" aria-label="RITUEL AROMA SALON トップへ" className="shrink-0">
          <span className="inline-flex flex-col leading-none">
            <span className="font-serif text-xl tracking-[0.4em] text-charcoal md:text-2xl">
              RITUEL
            </span>
            <span className="mt-0.5 font-serif text-[0.55rem] uppercase tracking-[0.38em] text-softbrown">
              Aroma Salon
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-charcoal/80 transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#reservation"
            className="rounded-full bg-gold px-6 py-2.5 text-sm text-cream shadow-sm transition-all hover:bg-gold/90 hover:shadow-md"
          >
            初回体験を予約する
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
          className="flex size-12 items-center justify-center rounded-full border border-gold/40 bg-cream/70 text-charcoal backdrop-blur-sm transition-colors hover:bg-cream lg:hidden"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-charcoal transition-transform duration-300 ${
                open ? 'translate-y-1.5 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-charcoal transition-transform duration-300 ${
                open ? '-translate-y-1.5 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ivory/97 backdrop-blur-md transition-all duration-500 lg:hidden ${
          open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex flex-1 flex-col items-center justify-center gap-8 px-8">
          <BrandMark className="mb-2" />
          <nav className="flex flex-col items-center gap-6">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-heading text-lg tracking-[0.16em] text-charcoal transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#reservation"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-gold px-10 py-4 text-base tracking-wide text-cream shadow-md transition-colors hover:bg-gold/90"
          >
            初回体験を予約する
          </a>
        </div>
      </div>
    </header>
  )
}
