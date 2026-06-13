import Image from 'next/image'
import { Reveal } from './reveal'

const CHIPS = ['Private Salon', 'Aroma Treatment', 'Women Only']

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-ecru via-ivory to-ivory pt-20 md:pt-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 pb-14 pt-3 md:grid-cols-2 md:gap-10 md:px-10 md:pb-24 md:pt-12">
        {/* Copy */}
        <div className="order-1 md:order-1">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-gold/40 bg-cream/70 px-3.5 py-1.5 text-[0.68rem] tracking-[0.14em] text-softbrown md:px-4 md:text-xs md:tracking-[0.18em]">
              完全予約制・女性のためのアロマサロン
            </span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-4 font-heading text-[2.25rem] leading-[1.42] tracking-[0.04em] text-charcoal text-balance sm:text-5xl md:mt-6 md:text-[3.4rem] md:leading-[1.5]">
              香りに包まれ、
              <br />
              わたしに戻る
              <br className="sm:hidden" />
              時間。
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-softbrown md:mt-6 md:leading-8">
              心と身体をゆるめる、
              <br className="sm:hidden" />
              完全予約制のプライベート
              <br className="hidden sm:block" />
              アロマトリートメント。
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-8">
              <a
                href="#reservation"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-rose px-7 py-3.5 text-[0.95rem] tracking-wide text-cream shadow-[0_10px_30px_-12px_rgba(207,163,156,0.9)] transition-all hover:bg-rose/90 hover:shadow-[0_14px_36px_-12px_rgba(207,163,156,0.95)] sm:w-auto md:px-8 md:py-4 md:text-base"
              >
                初回体験を予約する
                <span className="transition-transform group-hover:translate-x-1">
                  &rsaquo;
                </span>
              </a>
              <a
                href="#menu"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-gold/50 bg-cream/70 px-7 py-3.5 text-[0.95rem] tracking-wide text-charcoal transition-colors hover:bg-cream sm:w-auto md:px-8 md:py-4 md:text-base"
              >
                メニューを見る
                <span>&rsaquo;</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <p className="mt-4 text-sm text-softbrown md:mt-5">
              初めての方も安心してご相談いただけます。
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 md:mt-6">
              {CHIPS.map((chip) => (
                <li
                  key={chip}
                  className="font-serif text-xs uppercase tracking-[0.2em] text-gold"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={160} className="order-2 md:order-2">
          <div className="relative pb-6 md:pb-0">
            <div className="relative h-[min(68vw,18rem)] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(122,98,88,0.45)] sm:h-[22rem] md:h-auto md:rounded-[2.5rem]">
              <Image
                src="/images/hero.png"
                alt="ゴールドのドロッパーが付いたアロマオイルのボトルと花びら、やわらかな光に包まれたサロンの様子"
                width={900}
                height={1100}
                priority
                className="h-full w-full object-cover md:h-auto"
              />
            </div>
            <div className="absolute bottom-1 left-1/2 w-[84%] -translate-x-1/2 rounded-2xl border border-gold/30 bg-cream/88 px-4 py-3 text-center shadow-lg backdrop-blur-sm md:-bottom-5 md:left-auto md:right-6 md:w-auto md:translate-x-0 md:px-5 md:py-4 md:text-left">
              <p className="font-serif text-xs uppercase tracking-[0.25em] text-gold">
                First Visit
              </p>
              <p className="mt-1 text-sm leading-relaxed text-charcoal">
                初回アロマトリートメント
                <span className="ml-1 font-heading text-base text-charcoal">
                  60min
                </span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
