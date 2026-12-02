import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Anchor, Compass, ScrollText, Shield, Waves } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { IMAGES } from '../lib/images'
import { STATS } from '../data/content'
import { SmartImage } from '../components/ui/SmartImage'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Ornament } from '../components/ui/Ornament'
import { Counter } from '../components/ui/Counter'
import { PageNav } from '../components/ui/PageNav'

const HERO_FACTS = [
  { year: '1695', label: 'Первый поход', text: 'Осада без флота' },
  { year: '1696', label: 'Второй поход', text: 'Взятие Азова' },
  { year: 'Итог', label: 'Рождение флота', text: '«Морским судам быть»' },
]

const PREVIEW_EVENTS = [
  { date: '2–5 июля 1695', title: 'Осада начинается', text: 'Три корпуса подходят к Азову. Единого командующего нет.' },
  { date: '5 августа 1695', title: 'Штурм отбит', text: 'Потери около 1 500 человек. Крепость держится.' },
  { date: '19 июля 1696', title: 'Азов сдаётся', text: 'Флот блокирует город с моря. Гарнизон покидает крепость.' },
  { date: '30 октября 1696', title: 'Флот становится регулярным', text: 'Боярская дума постановляет: «Морским судам быть».' },
]

export default function Home() {
  const heroRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '32%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section ref={heroRef} className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
        <motion.div className="absolute inset-0 -z-20" style={reduce ? undefined : { y: imageY, scale: imageScale }}>
          <SmartImage
            image={IMAGES.heroCapture}
            sizes="100vw"
            priority
            className="h-full w-full object-cover"
            position="center 42%"
          />
        </motion.div>
        <div className="absolute inset-0 -z-10 hero-vignette" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/45 to-transparent md:hidden" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_78%_35%,rgba(198,166,108,0.12),transparent_65%)]" />

        <div className="pointer-events-none absolute inset-4 -z-10 hidden border border-white/[0.07] sm:block" />
        <span className="pointer-events-none absolute left-6 top-28 hidden h-28 w-px bg-gradient-to-b from-gold/60 to-transparent lg:block" />
        <span className="pointer-events-none absolute left-[1.35rem] top-[9.2rem] hidden h-1.5 w-1.5 rounded-full bg-gold lg:block" />

        <div className="container-luxe relative w-full pb-12 pt-36 md:pb-16">
          <motion.div
            style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8 xl:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold/70" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold/90">
                  Исторический проект · 8 класс
                </p>
              </div>

              <p className="mt-7 font-display text-lg italic tracking-wide text-gold-soft/90 sm:text-xl">
                Пётр I и борьба за выход к южным морям
              </p>

              <h1 className="mt-3 font-display text-[clamp(3.4rem,10.5vw,8.2rem)] font-medium leading-[0.84] tracking-[-0.03em] text-[#f2f4f7]">
                <span className="block">Азовские</span>
                <span className="mt-2 block italic gold-text">походы</span>
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="font-display text-[clamp(1.4rem,3vw,2rem)] tracking-[0.14em] text-silver/90">1695 — 1696</span>
                <span className="hidden h-px w-12 bg-white/20 sm:block" />
                <span className="text-[10px] uppercase tracking-[0.24em] text-mist/80">Два похода · Одна крепость · Начало флота</span>
              </div>

              <p className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-mist/90 sm:text-[1.05rem]">
                Первая крупная кампания молодого царя: неудача под Азовом, напряжённая работа над ошибками
                и победа, которая заставила Россию строить военный флот.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/background"
                  className="group inline-flex items-center justify-center gap-3 bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14110a] transition-colors duration-500 hover:bg-gold-soft"
                >
                  Начать путешествие
                  <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/timeline"
                  className="group inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-silver/90 backdrop-blur transition-all duration-500 hover:border-gold/60 hover:text-gold-soft"
                >
                  <ScrollText size={15} />
                  Хронология
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:block xl:col-span-5">
              <div className="ml-auto max-w-xs border-l border-white/15 pl-6">
                <p className="text-[9px] uppercase tracking-[0.3em] text-dim">В двух словах</p>
                <p className="mt-4 font-display text-[1.35rem] leading-snug text-silver/90">
                  Азов закрывал выход из Дона в Азовское море. Взять его без кораблей оказалось невозможно.
                </p>
                <div className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-mist/70">
                  <Compass size={14} className="text-gold/80" />
                  Дон · Азов · Азовское море
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
            {HERO_FACTS.map((fact) => (
              <div key={fact.year} className="bg-ink/70 px-5 py-4 backdrop-blur-sm">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg text-gold-soft">{fact.year}</span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-silver/75">{fact.label}</span>
                </div>
                <p className="mt-1 text-xs text-mist/70">{fact.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-5 right-5 hidden items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-white/30 md:flex">
          <span>Прокрутите вниз</span>
          <span className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ------------------------------------------------------------ INTRO + STATS */}
      <section className="section-pad relative">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="О чём этот проект"
                title={
                  <>
                    Два похода,
                    <br />
                    <span className="italic text-gold-soft">изменившие армию</span>
                  </>
                }
                text={
                  <>
                    <p>
                      Азовские походы 1695 и 1696 годов стали первым серьёзным военным делом Петра I. Молодой царь
                      отказался от прежней стратегии — идти через степи на Крым — и выбрал целью турецкую крепость
                      в устье Дона.
                    </p>
                    <p>
                      Первая попытка провалилась. Но именно из этого поражения выросла идея, определившая будущее
                      России: <strong>сильной морской державе нужен флот</strong>.
                    </p>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-9 border-l border-gold/40 pl-6">
              <p className="font-display text-[clamp(1.3rem,2.2vw,1.7rem)] leading-snug text-silver/85">
                «Первый поход показал, чего не хватает. Второй — чего можно добиться за одну зиму.»
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-dim">Главная мысль проекта</p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden border border-line/80 bg-line/80">
              {STATS.map((stat) => (
                <RevealItem key={stat.label} className="bg-graphite p-6 sm:p-7">
                  <p className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none text-gold-soft">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-silver/80">{stat.label}</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-dim">{stat.note}</p>
                </RevealItem>
              ))}
            </RevealGroup>
            <p className="mt-4 text-right text-[10px] uppercase tracking-[0.16em] text-dim">
              Данные по материалам БРЭ и «Военной энциклопедии»
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ WHY AZOV */}
      <section className="relative border-y border-line/70 bg-[#0a0c0f]">
        <div className="container-luxe grid gap-0 lg:grid-cols-2">
          <Reveal className="relative min-h-[360px] overflow-hidden lg:min-h-[620px]">
            <SmartImage
              image={IMAGES.montalegre}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="absolute inset-0 h-full w-full object-cover"
              position="center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-ink/5 lg:to-ink/70" />
            <span className="absolute inset-4 border border-white/10" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[9px] uppercase tracking-[0.24em] text-white/50">Гравюра · около 1700</p>
              <p className="mt-2 font-display text-xl text-white/90">Осада Азова. Монталегре</p>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center px-0 py-14 lg:px-16 lg:py-20">
            <Reveal>
              <SectionHeading
                eyebrow="Почему именно Азов"
                title={
                  <>
                    Ключ к южным
                    <br />
                    <span className="italic text-gold-soft">морям</span>
                  </>
                }
              />
            </Reveal>

            <div className="mt-9 space-y-7">
              {[
                {
                  icon: Waves,
                  title: 'Выход к морю',
                  text: 'Азов стоял в устье Дона, рядом с Азовским морем. Через него открывался путь к Чёрному морю и торговле.',
                },
                {
                  icon: Shield,
                  title: 'Защита юга',
                  text: 'Крымские татары и турки постоянно угрожали южным землям. Крепость была опорой их влияния в Приазовье.',
                },
                {
                  icon: Anchor,
                  title: 'База для флота',
                  text: 'Без порта и кораблей Россия не могла ни торговать на юге, ни воевать с Османской империей на равных.',
                },
              ].map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.08} className="flex gap-5">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-gold/25 text-gold/80">
                    <item.icon size={17} />
                  </span>
                  <div className="min-w-0 max-w-2xl">
                    <h3 className="font-display text-xl text-silver/95">{item.title}</h3>
                    <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-mist/80">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <Link to="/background" className="link-arrow mt-9">
                Подробнее о предпосылках
                <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ CAMPAIGNS */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Две кампании"
                title={
                  <>
                    От неудачи —
                    <br />
                    <span className="italic text-gold-soft">к победе</span>
                  </>
                }
                className="max-w-xl"
              />
              <p className="max-w-sm text-sm leading-relaxed text-mist/80">
                Сравните два года: чем отличалась подготовка, кто командовал войсками и какую роль сыграл флот.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                to: '/first-campaign',
                year: '1695',
                number: '01',
                title: 'Первый Азовский поход',
                lead: 'Осада без флота, три командующих и отступление после двух неудачных штурмов.',
                image: IMAGES.plan,
                tags: ['31 тыс. воинов', '2 штурма', 'неудача'],
                accent: false,
              },
              {
                to: '/second-campaign',
                year: '1696',
                number: '02',
                title: 'Второй Азовский поход',
                lead: 'Зимнее строительство флота, блокада с моря и капитуляция крепости 19 июля.',
                image: IMAGES.azovView,
                tags: ['75 тыс. воинов', '23 галеры', 'победа'],
                accent: true,
              },
            ].map((campaign, idx) => (
              <Reveal key={campaign.year} delay={idx * 0.1}>
                <Link
                  to={campaign.to}
                  className={`group block h-full overflow-hidden border transition-colors duration-500 ${
                    campaign.accent ? 'border-gold/30 bg-panel' : 'border-line/80 bg-panel/70'
                  } hover:border-gold/60`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <SmartImage
                      image={campaign.image}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                      <span className="font-display text-[clamp(3.5rem,8vw,5.5rem)] leading-none text-white/90">{campaign.year}</span>
                      <span className="mb-2 font-display text-sm tracking-[0.2em] text-gold/80">{campaign.number}</span>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight text-[#eef0f3]">{campaign.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist/85">{campaign.lead}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {campaign.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`border px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] ${
                            campaign.accent ? 'border-gold/30 text-gold-soft/90' : 'border-line text-mist/80'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="link-arrow mt-7">
                      Открыть раздел
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ TIMELINE PREVIEW */}
      <section className="relative overflow-hidden border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Хронология" title="Четыре поворота" className="max-w-lg" />
              <Link to="/timeline" className="link-arrow shrink-0">
                Вся временная шкала
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-gold/20 via-gold/50 to-gold/20 lg:block" />
            {PREVIEW_EVENTS.map((event, idx) => (
              <Reveal key={event.date} delay={idx * 0.08} className="relative">
                <span className="mb-6 block h-[15px] w-[15px] rotate-45 border border-gold/60 bg-[#0a0c0f]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/85">{event.date}</p>
                <h3 className="mt-3 font-display text-2xl leading-tight text-silver/95">{event.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist/75">{event.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ GALLERY PREVIEW */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Визуальные свидетельства"
              title={
                <>
                  Азов глазами
                  <br />
                  <span className="italic text-gold-soft">художников и картографов</span>
                </>
              }
              text={<p>Гравюры, карты и портреты эпохи. Каждое изображение снабжено подписью и указанием источника.</p>}
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Link to="/gallery" className="group relative block overflow-hidden border border-line/80">
                <div className="aspect-[4/3] lg:aspect-[16/11]">
                  <SmartImage
                    image={IMAGES.azovView}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <span className="absolute inset-3 border border-white/10" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">Гравюра · 1699</p>
                  <p className="mt-2 font-display text-2xl text-white/90">Пётр I под Азовом. Адриан Схонебек</p>
                </div>
              </Link>
            </Reveal>

            <div className="grid gap-5 lg:col-span-5">
              <Reveal delay={0.08}>
                <Link to="/gallery" className="group relative block overflow-hidden border border-line/80">
                  <div className="aspect-[16/9]">
                    <SmartImage
                      image={IMAGES.ship}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]"
                      position="center 35%"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 font-display text-lg text-white/90">Корабль «Крепость»</p>
                </Link>
              </Reveal>
              <Reveal delay={0.16}>
                <Link to="/gallery" className="group relative block overflow-hidden border border-line/80">
                  <div className="aspect-[16/9]">
                    <SmartImage
                      image={IMAGES.plan}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]"
                      position="center 40%"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 font-display text-lg text-white/90">План осады 1695–1696 годов</p>
                </Link>
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-8">
            <Link to="/gallery" className="link-arrow">
              Все изображения и карты
              <ArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ QUIZ CTA */}
      <section className="relative overflow-hidden border-t border-line/70 bg-graphite">
        <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_0%,rgba(198,166,108,0.14),transparent_65%)]" />
        <div className="container-luxe relative py-20 text-center md:py-28">
          <Ornament className="mb-8" />
          <Reveal>
            <p className="eyebrow eyebrow-center justify-center">Проверка знаний</p>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] text-[#f0f2f5]">
              Что вы запомнили
              <br />
              <span className="italic text-gold-soft">об Азовских походах?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-mist/80">
              Десять вопросов о причинах, событиях, командующих и итогах кампаний. После каждого ответа — короткое объяснение.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/quiz"
                className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14110a] transition hover:bg-gold-soft"
              >
                Пройти викторину
                <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <span className="text-[10px] uppercase tracking-[0.18em] text-dim">10 вопросов · объяснения · результат</span>
            </div>
          </Reveal>
        </div>
      </section>

      <PageNav current="/" />
    </>
  )
}
