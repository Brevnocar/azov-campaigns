import { cn } from '../../lib/cn'

export function Ornament({ className, wide = false }: { className?: string; wide?: boolean }) {
  return (
    <div className={cn('flex items-center justify-center gap-4 text-gold/70', className)} aria-hidden="true">
      <span className={cn('h-px bg-gradient-to-r from-transparent to-gold/50', wide ? 'w-24 sm:w-40' : 'w-12 sm:w-16')} />
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
        <path d="M9 0.8L10.9 7.1L17.2 9L10.9 10.9L9 17.2L7.1 10.9L0.8 9L7.1 7.1L9 0.8Z" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="9" cy="9" r="1.6" fill="currentColor" />
      </svg>
      <span className={cn('h-px bg-gradient-to-l from-transparent to-gold/50', wide ? 'w-24 sm:w-40' : 'w-12 sm:w-16')} />
    </div>
  )
}

export function CornerMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" className={cn('text-gold/50', className)} aria-hidden="true">
      <path d="M0 12V0H12" stroke="currentColor" strokeWidth="1" />
      <path d="M5 16V5H16" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
  )
}
