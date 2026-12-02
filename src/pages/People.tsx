import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Quote, X } from 'lucide-react'
import { IMAGES } from '../lib/images'
import { PEOPLE, type Person } from '../data/content'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { SmartImage } from '../components/ui/SmartImage'
import { PageNav } from '../components/ui/PageNav'

function PersonModal({ person, onClose }: { person: Person | null; onClose: () => void }) {
  const image = person?.imageKey ? IMAGES[person.imageKey] : null

  useEffect(() => {
    if (!person) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [person, onClose])

  return (
    <AnimatePresence>
      {person && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={person.name}
        >
          <motion.div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-line/80 bg-panel"
            initial={{ opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-white/15 bg-ink/60 text-silver/80 backdrop-blur transition hover:border-gold/60 hover:text-gold"
            >
              <X size={17} />
            </button>

            <div className="grid md:grid-cols-[0.8fr_1.2fr]">
              {image && (
                <div className="relative min-h-[300px] md:min-h-[520px]">
                  <SmartImage
                    image={image}
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-panel" />
                </div>
              )}
              <div className="p-6 sm:p-9 md:p-10">
                <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">{person.years}</p>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-tight text-[#eef0f3]">{person.name}</h2>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-mist/70">{person.role}</p>
                <p className="mt-6 text-sm leading-[1.85] text-mist/85">{person.text}</p>
                <div className="mt-6 flex items-start gap-3 border-l border-gold/40 pl-4">
                  <Quote size={15} className="mt-0.5 shrink-0 text-gold/70" />
                  <p className="text-xs leading-relaxed text-silver/80">{person.fact}</p>
                </div>
                {image && (
                  <p className="mt-7 border-t border-line/60 pt-4 text-[10px] leading-relaxed text-dim">
                    {image.title}. {image.author}, {image.date}. {image.license}. Источник: Wikimedia Commons.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function People() {
  const [selected, setSelected] = useState<Person | null>(null)
  const peter = PEOPLE[0]
  const others = PEOPLE.slice(1)

  return (
    <>
      <PageHero
        index="05"
        eyebrow="Исторические личности"
        title={
          <>
            Люди,
            <br />
            <span className="italic text-gold-soft">стоявшие у Азова</span>
          </>
        }
        lead={
          <>
            Царь, адмирал, генералиссимус, шотландский инженер и гетман. За каждым решением 1695 и 1696 годов
            стояли конкретные люди с разным опытом и разными интересами.
          </>
        }
        image={IMAGES.peter}
        imagePosition="center 18%"
        meta={[
          { label: 'Главные герои', value: 'Пётр I · Лефорт · Шеин' },
          { label: 'Военные специалисты', value: 'Гордон · Головин · Апраксин' },
          { label: 'Союзники', value: 'Мазепа · донские казаки' },
        ]}
      />

      {/* --------------------------------------------------------- PETER */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Главная фигура"
              title={
                <>
                  Царь, который
                  <br />
                  <span className="italic text-gold-soft">учился на войне</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="relative overflow-hidden border border-line/80">
                <div className="aspect-[3/4]">
                  <img
                    src={IMAGES.peter.src}
                    srcSet={IMAGES.peter.srcSet}
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    alt={IMAGES.peter.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <span className="absolute inset-3 border border-white/10" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-2xl text-white/90">Пётр I</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/50">1672–1725 · царь с 1682 года</p>
                </div>
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-dim">
                Годфри Неллер, 1698 · Общественное достояние
              </p>
            </Reveal>

            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-[9px] uppercase tracking-[0.24em] text-gold/80">{peter.role}</p>
                <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] leading-tight text-[#eef0f2]">Пётр I Алексеевич</h2>
                <div className="prose-luxe mt-6">
                  <p>{peter.text}</p>
                  <p>
                    Под Азовом Пётр прошёл путь от любознательного юноши до правителя, способного признать ошибку
                    и изменить план. Именно после 1695 года он начал строить флот, а после 1696-го — отправлять
                    дворян учиться за границу и готовить Великое посольство.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.12} className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border border-gold/25 bg-gold/[0.035] p-5">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-gold/80">Роль в 1695</p>
                  <p className="mt-2 font-display text-xl text-silver/95">Бомбардир и вдохновитель</p>
                  <p className="mt-1 text-xs leading-relaxed text-mist/75">
                    Формально не главнокомандующий, но именно он определял общий замысел и участвовал в боях.
                  </p>
                </div>
                <div className="border border-line/80 bg-panel/60 p-5">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-dim">Роль в 1696</p>
                  <p className="mt-2 font-display text-xl text-silver/95">Капитан галеры «Принципиум»</p>
                  <p className="mt-1 text-xs leading-relaxed text-mist/75">
                    Лично вывел флотилию в Азовское море и координировал действия армии и флота.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.18} className="mt-8 border-l border-gold/40 pl-5">
                <p className="font-display text-xl leading-snug text-silver/85">
                  «Неудача 1695 года стала не концом дела, а началом флота».
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-dim">Историческая оценка</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- OTHERS */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Участники"
                title={
                  <>
                    Те, кто командовал,
                    <br />
                    <span className="italic text-gold-soft">строил и сражался</span>
                  </>
                }
                className="max-w-2xl"
              />
              <p className="max-w-xs text-xs leading-relaxed text-mist/70">
                Нажмите на карточку, чтобы прочитать биографию и узнать роль человека в Азовских походах.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5">
            {others.map((person, idx) => {
              const image = person.imageKey ? IMAGES[person.imageKey] : null
              return (
                <Reveal key={person.id} delay={(idx % 5) * 0.06}>
                  <button
                    type="button"
                    onClick={() => setSelected(person)}
                    className="group block w-full text-left"
                    aria-label={`Открыть биографию: ${person.name}`}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden border border-line/80 bg-panel">
                      {image && (
                        <img
                          src={image.src}
                          srcSet={image.srcSet}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          alt={image.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top grayscale-[0.25] transition-all duration-[1.1s] group-hover:scale-[1.03] group-hover:grayscale-0"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                      <span className="absolute inset-3 border border-white/10" />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-ink/50 text-silver/70 opacity-0 backdrop-blur transition group-hover:opacity-100">
                        <ArrowUpRight size={13} />
                      </span>
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="font-display text-lg leading-tight text-white/95">{person.name}</p>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-gold/80">{person.years}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-mist/75">{person.role}</p>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- COMMAND STRUCTURE */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Управление"
              title="Как была устроена власть в 1696 году"
              align="center"
              text={<p>Во втором походе появилась ясная вертикаль: царь определял общий замысел, Шеин командовал армией, Лефорт — флотом.</p>}
            />
          </Reveal>

          <div className="mx-auto mt-12 max-w-4xl">
            <Reveal>
              <div className="mx-auto max-w-xs border border-gold/40 bg-gold/[0.04] p-5 text-center">
                <p className="text-[9px] uppercase tracking-[0.2em] text-gold/80">Общее руководство</p>
                <p className="mt-2 font-display text-2xl text-silver/95">Пётр I</p>
                <p className="mt-1 text-xs text-mist/70">Замысел кампании и координация</p>
              </div>
            </Reveal>
            <div className="mx-auto h-8 w-px bg-gradient-to-b from-gold/50 to-transparent" />
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { role: 'Армия', name: 'А. С. Шеин', note: '75 тыс. человек, три дивизии' },
                { role: 'Флот', name: 'Ф. Я. Лефорт', note: '23 галеры, корабли, брандеры' },
                { role: 'Осадные работы', name: 'П. И. Гордон', note: 'траншеи, батареи, инженерия' },
              ].map((item, idx) => (
                <Reveal key={item.role} delay={idx * 0.08}>
                  <div className="border border-line/80 bg-panel/60 p-5 text-center">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-dim">{item.role}</p>
                    <p className="mt-2 font-display text-xl text-silver/95">{item.name}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-mist/70">{item.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PersonModal person={selected} onClose={() => setSelected(null)} />
      <PageNav current="/people" />
    </>
  )
}
