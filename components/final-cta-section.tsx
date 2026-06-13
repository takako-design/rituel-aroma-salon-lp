import Image from 'next/image'
import { Reveal } from './reveal'
import { SectionLabel, GoldDivider, BrandMark } from './brand'

export function FinalCtaSection() {
  return (
    <section id="reservation" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/final-cta.png"
          alt=""
          aria-hidden="true"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ivory/82" />
      </div>

      <div className="relative mx-auto max-w-2xl px-5 py-24 text-center md:py-32">
        <Reveal>
          <SectionLabel>Reservation</SectionLabel>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-5 font-heading text-3xl leading-[1.6] tracking-[0.04em] text-charcoal text-balance sm:text-4xl">
            深く息をするように、
            <br />
            自分をいたわる時間を。
          </h2>
        </Reveal>
        <Reveal delay={170}>
          <GoldDivider className="my-7" />
        </Reveal>
        <Reveal delay={230}>
          <p className="mx-auto max-w-md text-[0.95rem] leading-8 text-softbrown">
            忙しい毎日の中に、静かに整うひとときを。まずは初回体験からお試しください。
          </p>
        </Reveal>
        <Reveal delay={320}>
          <a
            href="#reservation"
            className="group mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-rose px-10 py-5 text-lg tracking-wide text-cream shadow-[0_16px_40px_-16px_rgba(207,163,156,0.95)] transition-all hover:bg-rose/90"
          >
            初回体験を予約する
            <span className="transition-transform group-hover:translate-x-1">
              &rsaquo;
            </span>
          </a>
          <p className="mt-5 text-sm text-softbrown">
            初めての方も安心してご相談いただけます。
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-ecru px-5 pb-28 pt-16 text-center md:px-10 md:pb-16">
      <BrandMark />
      <p className="mt-6 text-xs leading-relaxed tracking-wide text-softbrown">
        女性のための完全予約制プライベートアロマサロン
      </p>
      <div className="mx-auto my-7 h-px w-16 bg-gold/40" />
      <p className="text-xs leading-relaxed text-softbrown">
        本サイトは LENTO DESIGN による自主制作（Concept Work）です。
        <br />
        架空のサロンを想定したポートフォリオ用デザインであり、実在の店舗・サービスではありません。
      </p>
      <p className="mt-6 font-serif text-[0.65rem] uppercase tracking-[0.3em] text-gold">
        RITUEL Aroma Salon — Concept Work
      </p>
    </footer>
  )
}
