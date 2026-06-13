'use client'

import { useState } from 'react'
import { Reveal } from './reveal'
import { SectionLabel } from './brand'

const FAQS = [
  {
    q: '初めてでも予約できますか？',
    a: 'はい。初めての方にも安心していただけるよう、最初に丁寧にカウンセリングを行います。',
  },
  {
    q: '何を選べばいいかわからない場合は？',
    a: '初回体験コースがおすすめです。当日の状態に合わせて香りや施術内容をご相談いただけます。',
  },
  {
    q: '強い勧誘はありますか？',
    a: 'ありません。ご自身のペースで通っていただけるサロンです。',
  },
  {
    q: '当日の持ち物はありますか？',
    a: '特別な持ち物は不要です。リラックスできる状態でお越しください。',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-ivory px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <Reveal>
            <SectionLabel>FAQ</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-heading text-2xl leading-[1.7] tracking-[0.04em] text-charcoal sm:text-3xl">
              よくあるご質問
            </h2>
          </Reveal>
        </div>

        <ul className="mt-10 flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i
            const panelId = `faq-panel-${i}`
            return (
              <Reveal as="li" delay={i * 70} key={faq.q}>
                <div className="overflow-hidden rounded-2xl border border-pinkbeige/60 bg-cream">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[0.95rem] leading-relaxed text-charcoal">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative size-5 shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-current" />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-pinkbeige/50 px-6 py-5 text-sm leading-7 text-softbrown">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>

        <Reveal delay={120}>
          <div className="mt-10 text-center">
            <a
              href="#reservation"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-9 py-4 text-base tracking-wide text-cream shadow-[0_12px_32px_-14px_rgba(184,154,98,0.9)] transition-all hover:bg-gold/90"
            >
              初回体験を予約する
              <span className="transition-transform group-hover:translate-x-1">
                &rsaquo;
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
