import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { NAV } from '../../data/content'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line/80 bg-[#07080a]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[clamp(8rem,26vw,24rem)] leading-none text-white/[0.025]"
      >
        1696
      </span>

      <div className="container-luxe relative py-14 md:py-20">
        <div className="flex flex-col gap-8 border-b border-line/70 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Послесловие</p>
            <p className="mt-5 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.2] text-[#e9ecf0]">
              Азов стал первой крупной победой молодого царя и первым шагом к созданию регулярного флота России.
            </p>
          </div>
          <Link
            to="/legacy"
            className="group inline-flex shrink-0 items-center gap-3 border border-gold/35 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-soft transition hover:border-gold hover:bg-gold/10"
          >
            Итоги и значение
            <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist/80">
              Образовательный исторический сайт о двух походах Петра I к Азову — о неудаче, работе над ошибками
              и первой морской победе России.
            </p>
            <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-dim">1695 — 1696 · Азов · Дон · Азовское море</p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold/80">Разделы</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
              <li>
                <Link to="/" className="text-sm text-mist transition hover:text-silver">
                  Главная
                </Link>
              </li>
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-mist transition hover:text-silver">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/quiz" className="text-sm text-mist transition hover:text-silver">
                  Викторина
                </Link>
              </li>
              <li>
                <Link to="/sources" className="text-sm text-mist transition hover:text-silver">
                  Источники
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold/80">О проекте</h3>
            <p className="mt-5 text-sm leading-relaxed text-mist/80">
              Школьный проект по истории России. Материалы предназначены для знакомства с событиями
              Азовских походов 1695–1696 годов.
            </p>
            <Link to="/sources" className="link-arrow mt-5">
              Источники и изображения
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-line/70 pt-6 text-[10px] uppercase tracking-[0.16em] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 · Азовские походы Петра I · Учебный проект · 8В · Демидов Иван</p>
          <div className="flex items-center gap-6">
            <p>Исторические изображения — общественное достояние / CC BY-SA</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-2 text-silver/70 transition hover:text-gold"
              aria-label="Наверх"
            >
              Наверх
              <ArrowUp size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
