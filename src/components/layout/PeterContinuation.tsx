import { ArrowUpRight, BookOpen, Compass, Ship } from 'lucide-react'
import { IMAGES } from '../../lib/images'
import { SmartImage } from '../ui/SmartImage'
import { Reveal } from '../ui/Reveal'

const PETER_SITE = 'https://brevnocar.github.io/peter-the-great-website/'

const HIGHLIGHTS = [
  { icon: BookOpen, label: 'Реформы' },
  { icon: Ship, label: 'Флот' },
  { icon: Compass, label: 'Новая эпоха' },
]

export function PeterContinuation() {
  return (
    <section
      aria-labelledby="peter-continuation-title"
      className="relative isolate overflow-hidden border-t border-line/80 bg-[#0a0c0f]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(85%_100%_at_15%_0%,rgba(198,166,108,0.1),transparent_60%),radial-gradient(70%_90%_at_100%_100%,rgba(203,208,216,0.05),transparent_60%)]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-0 -z-10 select-none font-display text-[clamp(7rem,20vw,18rem)] leading-none text-white/[0.025]"
      >
        ПЁТРЪ
      </span>

      <div className="container-luxe relative py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto max-w-sm">
              <div className="relative overflow-hidden border border-line/80 bg-panel">
                <div className="aspect-[3/4]">
                  <SmartImage
                    image={IMAGES.peter}
                    sizes="(max-width: 1024px) 80vw, 30vw"
                    className="h-full w-full object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <span className="absolute inset-3 border border-white/10" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-2xl text-white/95">Пётр I</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/55">1672–1725 · царь и реформатор</p>
                </div>
              </div>
              <p className="mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-dim">
                Годфри Неллер, 1698 · Общественное достояние
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold/70" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/85">После Азова</p>
              </div>
              <h2
                id="peter-continuation-title"
                className="mt-5 font-display text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.02] text-[#f0f2f5]"
              >
                Продолжить изучение{' '}
                <br />
                <span className="italic text-gold-soft">истории Петра Великого</span>
              </h2>
              <div className="prose-luxe mt-6 max-w-2xl">
                <p>
                  Пётр I вошёл в историю как царь-реформатор, полководец и корабельный мастер. Он изменил армию,
                  управление, образование и повседневный быт, основал Санкт-Петербург и добился выхода к Балтийскому
                  морю.
                </p>
                <p>
                  Но именно под Азовом в 1695–1696 годах он впервые прошёл школу большой войны: научился признавать
                  ошибки, строить флот и доводить кампанию до победы. Этот опыт стал точкой отсчёта дальнейших
                  преобразований.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {HIGHLIGHTS.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 border border-line/80 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-mist/70"
                  >
                    <item.icon size={11} className="text-gold/70" />
                    {item.label}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <a
                href={PETER_SITE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Перейти на сайт «Пётр I — жизнь, реформы и эпоха перемен» (откроется в новой вкладке)"
                className="group relative mt-8 block overflow-hidden border border-gold/30 bg-panel/70 transition-all duration-500 hover:border-gold/70 hover:bg-panel"
              >
                <div className="grid sm:grid-cols-[minmax(150px,34%)_1fr]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-ink sm:aspect-auto sm:min-h-[190px]">
                    <SmartImage
                      image={IMAGES.heroCapture}
                      sizes="(max-width: 640px) 100vw, 22vw"
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-ink/10 sm:to-panel/95" />
                    <span className="absolute inset-3 border border-white/10" />
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold/80">
                        Предыдущий проект
                      </p>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-mist/70 transition-all duration-500 group-hover:border-gold/60 group-hover:text-gold">
                        <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                    <p className="mt-2 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight text-[#eef0f3]">
                      Пётр I — жизнь, реформы и эпоха перемен
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-mist/70">
                      Подробная биография, реформы, войны и культура петровской эпохи — на отдельном сайте проекта.
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft/90">
                      Открыть сайт
                      <ArrowUpRight size={12} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
