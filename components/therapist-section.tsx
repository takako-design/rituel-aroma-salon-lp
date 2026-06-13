import Image from 'next/image'
import { Reveal } from './reveal'
import { SectionLabel } from './brand'

export function TherapistSection() {
  return (
    <section
      id="therapist"
      className="bg-ecru px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.85fr_1fr] md:gap-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-32px_rgba(122,98,88,0.5)] md:rounded-[2.5rem]">
            <Image
              src="/images/therapist.png"
              alt="リネンの装いでアロマオイルを手にした、穏やかな表情のセラピスト"
              width={620}
              height={760}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionLabel>Therapist</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-heading text-2xl leading-[1.7] tracking-[0.04em] text-charcoal text-balance sm:text-[2rem]">
              一人ひとりの呼吸に合わせて、
              <br />
              丁寧に整えます。
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 text-[0.95rem] leading-8 text-softbrown">
              その日の体調や気分を伺いながら、香りと施術内容をご提案します。初めての方にも安心して過ごしていただけるよう、静かなペースでご案内します。
            </p>
          </Reveal>
          <Reveal delay={260}>
            <p className="mt-6 inline-flex rounded-full border border-gold/40 bg-cream/70 px-5 py-2.5 text-sm leading-relaxed text-charcoal">
              強い勧誘はありません。ご自身のペースでご利用いただけます。
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
