import { Reveal } from './reveal'
import { SectionLabel } from './brand'

const STEPS = [
  {
    title: 'Web予約',
    desc: 'ご希望の日時とメニューをお選びください。',
  },
  {
    title: 'カウンセリング',
    desc: '体調や気分に合わせて香りを選びます。',
  },
  {
    title: 'トリートメント',
    desc: '静かな空間で、ゆっくりと施術を行います。',
  },
  {
    title: 'アフタータイム',
    desc: 'お茶を飲みながら、余韻の時間をお過ごしください。',
  },
]

export function FlowSection() {
  return (
    <section id="flow" className="bg-ivory px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Reveal>
            <SectionLabel>Flow</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-heading text-2xl leading-[1.7] tracking-[0.04em] text-charcoal text-balance sm:text-3xl">
              ご予約から当日までの流れ。
            </h2>
          </Reveal>
        </div>

        <ol className="relative mt-12 pl-2">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[1.45rem] top-6 w-px bg-gold/30"
          />
          {STEPS.map((step, i) => (
            <Reveal as="li" delay={i * 100} key={step.title}>
              <div className="relative flex gap-5 pb-9 last:pb-0">
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-cream font-serif text-sm tracking-wide text-gold shadow-sm">
                  0{i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-heading text-base text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-7 text-softbrown">
                    {step.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
