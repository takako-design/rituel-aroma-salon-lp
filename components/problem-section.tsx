import { Reveal } from './reveal'
import { SectionLabel, GoldDivider } from './brand'

const PAINS = [
  '肩や首まわりが重い',
  '眠りが浅く、疲れが残る',
  'ひとりで静かに休みたい',
  '自分に合うケアを受けたい',
]

export function ProblemSection() {
  return (
    <section id="problem" className="bg-ivory px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <SectionLabel>Problem</SectionLabel>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-5 font-heading text-2xl leading-[1.7] tracking-[0.04em] text-charcoal text-balance sm:text-3xl">
            気づかないうちに、
            <br />
            ずっと力が入っていませんか。
          </h2>
        </Reveal>
        <Reveal delay={180}>
          <GoldDivider className="my-7" />
        </Reveal>
        <Reveal delay={240}>
          <p className="mx-auto max-w-xl text-[0.95rem] leading-8 text-softbrown">
            仕事、家事、人間関係。
            <br className="hidden sm:block" />
            毎日を頑張るほど、自分の疲れには気づきにくくなるもの。RITUELは、そんなあなたが静かに呼吸を取り戻すための場所です。
          </p>
        </Reveal>
      </div>

      <ul className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        {PAINS.map((pain, i) => (
          <Reveal as="li" delay={i * 90} key={pain}>
            <div className="flex items-center gap-4 rounded-2xl border border-pinkbeige/60 bg-cream/70 px-6 py-5 shadow-[0_10px_30px_-22px_rgba(122,98,88,0.5)]">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M7 1.5c1.4 2 1.4 3.6 0 5.5-1.4-1.9-1.4-3.5 0-5.5Zm0 11c-1.4-2-1.4-3.6 0-5.5 1.4 1.9 1.4 3.5 0 5.5Z"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[0.95rem] leading-relaxed text-charcoal">
                {pain}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
