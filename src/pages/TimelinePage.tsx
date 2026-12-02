import { useCallback } from 'react'
import { TIMELINE } from '../data/content'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Ornament } from '../components/ui/Ornament'
import { PageNav } from '../components/ui/PageNav'
import { cn } from '../lib/cn'

const YEARS = ['1686', '1687', '1689', '1694', '1695', '1696', '1700', '1711']

export default function TimelinePage() {
  const scrollToYear = useCallback((year: string) => {
    const target = document.getElementById(`year-${year}`)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 130
    window.scrollTo({ top, behavior: 'smooth' })
  }, [])

  return (
    <>
      <PageHero
        index="04"
        eyebrow="Хронология"
        title={
          <>
            Событие
            <br />
            <span className="italic text-gold-soft">за событием</span>
          </>
        }
        lead={
          <>
            От первого Крымского похода до возвращения Азова Турции: двадцать одна остановка на пути длиной
            в четверть века. Нажимайте на год, чтобы перейти к нужному событию.
          </>
        }
        watermark="1695"
        compact
        meta={[
          { label: 'Период', value: '1686–1711' },
          { label: 'Ключевые годы', value: '1695 и 1696' },
          { label: 'Формат', value: 'интерактивная шкала' },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {YEARS.map((year) => (
            <button
              key={year}
              onClick={() => scrollToYear(year)}
              className="border border-white/15 px-3.5 py-2 font-display text-base text-silver/80 transition hover:border-gold/60 hover:text-gold-soft"
            >
              {year}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="container-luxe">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <SectionHeading
                eyebrow="Временная шкала"
                title="Два похода в контексте эпохи"
                align="center"
                text={
                  <p>
                    Азовские походы не начались с нуля и не закончились взятием крепости. Они выросли из
                    предыдущей войны и повлияли на всю дальнейшую политику Петра.
                  </p>
                }
              />
            </Reveal>
          </div>

          <div className="relative mx-auto mt-16 max-w-6xl 2xl:max-w-[90rem]">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-gold/10 via-gold/40 to-gold/10 md:left-1/2" />

            {TIMELINE.map((event, idx) => {
              const left = idx % 2 === 0
              const firstOfYear = TIMELINE.findIndex((entry) => entry.year === event.year) === idx
              return (
                <div
                  key={`${event.year}-${event.title}`}
                  id={firstOfYear ? `year-${event.year}` : undefined}
                  className="relative grid scroll-mt-32 pb-9 last:pb-0 md:grid-cols-2 md:gap-16"
                >
                  <span
                    className="absolute left-0 top-7 z-10 flex h-[15px] w-[15px] -translate-x-[0px] rotate-45 items-center justify-center border border-gold/50 bg-ink md:left-1/2 md:-translate-x-1/2"
                    aria-hidden="true"
                  >
                    <span className={cn('h-[5px] w-[5px]', event.highlight ? 'bg-gold' : 'bg-gold/40')} />
                  </span>

                  <div
                    className={cn(
                      'pl-9 md:pl-0',
                      left ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4',
                    )}
                  >
                    <Reveal delay={0.04}>
                      <div
                        className={cn(
                          'border p-5 transition-colors duration-500 sm:p-6',
                          event.highlight
                            ? 'border-gold/35 bg-gold/[0.035] hover:border-gold/60'
                            : 'border-line/80 bg-panel/60 hover:border-line',
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-display text-lg text-gold-soft md:hidden">{event.year}</span>
                          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold/80">{event.tag}</span>
                          {event.date && <span className="text-[9px] uppercase tracking-[0.14em] text-dim">{event.date}</span>}
                        </div>
                        <h3 className="mt-2.5 font-display text-[1.4rem] leading-tight text-silver/95 sm:text-2xl">{event.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-mist/80">{event.text}</p>
                      </div>
                    </Reveal>
                  </div>

                  <div
                    className={cn(
                      'hidden md:flex',
                      left ? 'md:col-start-2 md:row-start-1 md:justify-start md:pl-4' : 'md:col-start-1 md:row-start-1 md:justify-end md:pr-4',
                    )}
                  >
                    <Reveal delay={0.08} className={cn(left ? 'text-left' : 'text-right')}>
                      <span className="block font-display text-[clamp(3.5rem,7vw,6rem)] leading-none text-white/[0.07]">{event.year}</span>
                      <span className="mt-2 block text-[9px] uppercase tracking-[0.26em] text-dim">год</span>
                    </Reveal>
                  </div>
                </div>
              )
            })}
          </div>

          <Ornament className="mt-16" wide />
          <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-relaxed text-mist/60">
            Даты до 1918 года приведены по старому стилю, если не указано иное. В скобках иногда даётся новый стиль.
          </p>
        </div>
      </section>

      <PageNav current="/timeline" />
    </>
  )
}
