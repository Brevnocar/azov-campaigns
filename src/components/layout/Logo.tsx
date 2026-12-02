import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Азовские походы — на главную">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="17.5" stroke="currentColor" strokeWidth="0.9" className="text-gold/60 transition-colors group-hover:text-gold" />
          <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="0.6" className="text-silver/20" />
          <path d="M24 6.5L26.6 21.4L41.5 24L26.6 26.6L24 41.5L21.4 26.6L6.5 24L21.4 21.4L24 6.5Z" fill="currentColor" className="text-gold/85" />
          <circle cx="24" cy="24" r="2.4" fill="#0b0c0e" stroke="currentColor" strokeWidth="0.8" className="text-gold-soft/90" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold uppercase tracking-[0.18em] text-[#eef0f3]">Азовъ</span>
        {!compact && (
          <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.26em] text-mist/80">Походы Петра I · 1695–1696</span>
        )}
      </span>
    </Link>
  )
}

export function QuizButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/quiz"
      onClick={onClick}
      className={cn(
        'group inline-flex items-center gap-3 border border-gold/40 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-soft transition-all duration-500 hover:border-gold hover:bg-gold/10',
        className,
      )}
    >
      Викторина
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-500 group-hover:translate-x-1">
        <path d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    </Link>
  )
}
