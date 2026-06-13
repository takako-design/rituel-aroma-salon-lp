import Image from 'next/image'
import { Reveal } from './reveal'
import { SectionLabel, GoldDivider } from './brand'

const MENUS = [
  {
    en: '初回アロマトリートメント',
    time: '60min',
    desc: 'まずはサロンの空気感を体験したい方へ。',
    img: '/images/menu-1.png',
    alt: 'うつ伏せでアロマトリートメントを受ける女性と、肩にそっと添えられたセラピストの手',
    badge: 'はじめての方に',
  },
  {
    en: 'Deep Relax Body',
    time: '90min',
    desc: '肩・背中・脚まで、全身をゆっくり整えたい方へ。',
    img: '/images/menu-2.png',
    alt: '大理石のトレイに置かれた2本のアロマオイルとリネンタオル、白い花',
    badge: null,
  },
  {
    en: 'Head & Neck Care',
    time: '45min',
    desc: '目元や首まわりの重さが気になる方へ。',
    img: '/images/menu-3.png',
    alt: '女性の頭部とこめかみをやさしく包み込むセラピストの手',
    badge: null,
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="bg-ivory px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Reveal>
            <SectionLabel>Treatment</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-heading text-2xl leading-[1.7] tracking-[0.04em] text-charcoal text-balance sm:text-3xl">
              はじめての方にも選びやすい、
              <br />
              やさしいメニュー。
            </h2>
          </Reveal>
          <Reveal delay={170}>
            <GoldDivider className="mt-7" />
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {MENUS.map((menu, i) => (
            <Reveal as="li" delay={i * 110} key={menu.en}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-pinkbeige/50 bg-cream shadow-[0_18px_50px_-30px_rgba(122,98,88,0.55)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_60px_-30px_rgba(122,98,88,0.6)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={menu.img}
                    alt={menu.alt}
                    width={500}
                    height={375}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {menu.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-rose/90 px-3 py-1 text-xs tracking-wide text-cream shadow-sm">
                      {menu.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-lg leading-relaxed text-charcoal">
                    {menu.en}
                    <span className="ml-2 font-serif text-sm tracking-wide text-gold">
                      {menu.time}
                    </span>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-softbrown">
                    {menu.desc}
                  </p>
                  <a
                    href="#reservation"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm tracking-wide text-gold transition-colors hover:text-rose"
                  >
                    このメニューを予約する
                    <span>&rsaquo;</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120}>
          <div className="mt-12 text-center">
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
