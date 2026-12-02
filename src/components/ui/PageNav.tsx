import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const ORDER = [
  { to: '/', label: 'Главная' },
  { to: '/background', label: 'Предпосылки' },
  { to: '/first-campaign', label: 'Первый поход' },
  { to: '/second-campaign', label: 'Второй поход' },
  { to: '/timeline', label: 'Хронология' },
  { to: '/people', label: 'Личности' },
  { to: '/gallery', label: 'Галерея' },
  { to: '/legacy', label: 'Итоги' },
  { to: '/more', label: 'Дополнительно' },
  { to: '/quiz', label: 'Викторина' },
  { to: '/sources', label: 'Источники' },
]

export function PageNav({ current }: { current: string }) {
  const index = ORDER.findIndex((item) => item.to === current)
  const prev = index > 0 ? ORDER[index - 1] : null
  const next = index >= 0 && index < ORDER.length - 1 ? ORDER[index + 1] : null

  if (!prev && !next) return null

  return (
    <nav className="border-t border-line/70 bg-[#07080a]" aria-label="Переход между разделами">
      <div className="container-luxe grid gap-px sm:grid-cols-2">
        {prev ? (
          <Link
            to={prev.to}
            className="group flex items-center gap-5 border-b border-line/70 py-7 transition-colors hover:bg-white/[0.02] sm:border-b-0 sm:border-r sm:pr-8"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-mist transition group-hover:border-gold/50 group-hover:text-gold">
              <ArrowLeft size={16} />
            </span>
            <span>
              <span className="block text-[9px] uppercase tracking-[0.24em] text-dim">Назад</span>
              <span className="mt-1 block font-display text-xl text-silver/90 transition group-hover:text-gold-soft">{prev.label}</span>
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next && (
          <Link
            to={next.to}
            className="group flex items-center justify-between gap-5 py-7 transition-colors hover:bg-white/[0.02] sm:pl-8"
          >
            <span className="sm:ml-auto sm:text-right">
              <span className="block text-[9px] uppercase tracking-[0.24em] text-dim">Далее</span>
              <span className="mt-1 block font-display text-xl text-silver/90 transition group-hover:text-gold-soft">{next.label}</span>
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-mist transition group-hover:border-gold/50 group-hover:text-gold">
              <ArrowRight size={16} />
            </span>
          </Link>
        )}
      </div>
    </nav>
  )
}
