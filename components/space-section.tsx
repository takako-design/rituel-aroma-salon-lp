import Image from 'next/image'
import { Reveal } from './reveal'
import { SectionLabel } from './brand'

const FEATURES = [
  {
    title: '完全予約制',
    desc: '周りを気にせず、ゆっくり過ごせます。',
  },
  {
    title: '香りのカウンセリング',
    desc: 'その日の気分に合わせて香りを選びます。',
  },
  {
    title: '余韻の時間',
    desc: '施術後も急がず、お茶とともに整える時間を。',
  },
]

export function SpaceSection() {
  return (
    <section
      id="space"
      className="bg-gradient-to-b from-ecru to-pinkbeige/40 px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="md:order-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-32px_rgba(122,98,88,0.5)] md:rounded-[2.5rem]">
              <Image
                src="/images/space.png"
                alt="リネンと間接照明、キャンドルとアロマボトルが置かれた静かなプライベートサロンの施術室"
                width={800}
                height={760}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="md:order-1">
          <Reveal>
            <SectionLabel>Space</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-heading text-2xl leading-[1.7] tracking-[0.04em] text-charcoal text-balance sm:text-[2rem]">
              静かに過ごせる、
              <br />
              あなただけのプライベート空間。
            </h2>
          </Reveal>

          <ul className="mt-9 flex flex-col gap-4">
            {FEATURES.map((f, i) => (
              <Reveal as="li" delay={i * 100} key={f.title}>
                <div className="rounded-2xl border border-cream/80 bg-cream/70 px-6 py-5 shadow-[0_12px_34px_-26px_rgba(122,98,88,0.5)] backdrop-blur-sm">
                  <h3 className="flex items-center gap-3 font-heading text-base text-charcoal">
                    <span className="font-serif text-sm tracking-[0.2em] text-gold">
                      0{i + 1}
                    </span>
                    {f.title}
                  </h3>
                  <p className="mt-2 pl-9 text-sm leading-7 text-softbrown">
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
