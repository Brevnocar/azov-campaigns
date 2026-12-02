import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Compass, ScrollText } from 'lucide-react'
import { Ornament } from '../components/ui/Ornament'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(90%_90%_at_50%_20%,rgba(198,166,108,0.12),transparent_60%),radial-gradient(70%_70%_at_15%_80%,rgba(203,208,216,0.05),transparent_65%)]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[clamp(12rem,40vw,34rem)] leading-none text-white/[0.03]"
      >
        404
      </span>
      <div className="pointer-events-none absolute inset-5 -z-10 hidden border border-white/[0.06] md:block" />

      <div className="container-luxe relative w-full pb-20 pt-36 text-center">
        <Ornament className="mb-8" />
        <p className="eyebrow eyebrow-center justify-center">Страница не найдена</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.6rem,7vw,5rem)] leading-[1.02] text-[#f0f2f5]">
          Этот маршрут
          <br />
          <span className="italic text-gold-soft">не отмечен на карте</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-mist/80">
          Возможно, ссылка устарела или в адресе есть опечатка. Вернитесь на главную или продолжите
          путешествие по хронологии Азовских походов.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14110a] transition hover:bg-gold-soft sm:w-auto"
          >
            <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-1" />
            На главную
          </Link>
          <Link
            to="/timeline"
            className="inline-flex w-full items-center justify-center gap-3 border border-white/20 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-silver/90 transition hover:border-gold/60 hover:text-gold-soft sm:w-auto"
          >
            <ScrollText size={14} />
            Хронология
          </Link>
        </div>

        <div className="mx-auto mt-14 flex max-w-md flex-col items-center gap-2 border-t border-line/70 pt-6">
          <Compass size={16} className="text-gold/60" />
          <p className="text-[10px] uppercase tracking-[0.18em] text-dim">1695 — 1696 · Дон · Азов · Азовское море</p>
          <Link to="/gallery" className="link-arrow mt-1">
            Посмотреть галерею
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )
}
