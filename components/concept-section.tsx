import Image from 'next/image'
import { Reveal } from './reveal'
import { SectionLabel } from './brand'

export function ConceptSection() {
  return (
    <section id="concept" className="bg-ecru px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-32px_rgba(122,98,88,0.5)] md:rounded-[2.5rem]">
            <Image
              src="/images/concept.png"
              alt="やわらかなリネンの上にそっと置かれた手元と、淡い光に照らされたアロマオイル"
              width={800}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionLabel>Concept</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-heading text-2xl leading-[1.7] tracking-[0.04em] text-charcoal text-balance sm:text-[2rem]">
              香りと手のぬくもりで、
              <br />
              心までほどける時間を。
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <span aria-hidden="true" className="mt-7 block h-px w-16 bg-gold/50" />
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 text-[0.95rem] leading-8 text-softbrown">
              その日の気分やコンディションに合わせて香りを選び、ゆっくりと呼吸が深まるようにトリートメントを行います。
            </p>
            <p className="mt-4 text-[0.95rem] leading-8 text-softbrown">
              ただ癒されるだけではなく、自分を大切にする感覚を取り戻す時間へ。
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
