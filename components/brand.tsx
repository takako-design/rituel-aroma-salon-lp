export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 text-gold ${className}`}
    >
      <span className="h-px w-10 bg-gold/50" />
      <svg width="22" height="10" viewBox="0 0 22 10" fill="none" className="shrink-0">
        <path
          d="M1 5h6m8 0h6M11 1.5c1.2 1 1.2 2 0 3.5-1.2-1.5-1.2-2.5 0-3.5Zm0 7c-1.2-1-1.2-2 0-3.5 1.2 1.5 1.2 2.5 0 3.5Z"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px w-10 bg-gold/50" />
    </span>
  )
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-serif text-sm uppercase tracking-[0.32em] text-gold">
      {children}
    </p>
  )
}

export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="font-serif text-2xl tracking-[0.42em] text-charcoal">
        RITUEL
      </span>
      <span className="mt-1 font-serif text-[0.6rem] uppercase tracking-[0.4em] text-softbrown">
        Aroma Salon
      </span>
    </span>
  )
}
