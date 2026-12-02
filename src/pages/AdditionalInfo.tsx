import { Link } from 'react-router-dom'
import {
  Anchor,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Compass,
  Globe2,
  Landmark,
  Ship,
  Sparkles,
  UserRound,
} from 'lucide-react'
import {
  ADDITIONAL_FACTS,
  ADDITIONAL_STORIES,
  AZOV_AFTER,
  FLEET_STATS,
  PETER_POLICY,
  type AdditionalStory,
} from '../data/content'
import { IMAGES } from '../lib/images'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { Figure } from '../components/ui/Figure'
import { PageNav } from '../components/ui/PageNav'
import { cn } from '../lib/cn'

const STORY_ICONS = {
  tana: Globe2,
  why: Compass,
  fleet: Ship,
  'peter-role': UserRound,
  after: Landmark,
  politics: Sparkles,
} as const

const STORY_SPANS: Record<string, string> = {
  tana: 'lg:col-span-7',
  why: 'lg:col-span-5',
  fleet: 'lg:col-span-4',
  'peter-role': 'lg:col-span-4',
  after: 'lg:col-span-4',
  politics: 'lg:col-span-12',
}

function StoryCard({ story, index }: { story: AdditionalStory; index: number }) {
  const Icon = STORY_ICONS[story.id as keyof typeof STORY_ICONS] ?? Sparkles
  const image = story.imageKey ? IMAGES[story.imageKey] : null
  const wide = story.id === 'politics'

  return (
    <Reveal className={cn('h-full', STORY_SPANS[story.id])}>
      <article
        className={cn(
          'group flex h-full flex-col overflow-hidden border border-line/80 bg-panel/60 transition-colors duration-500 hover:border-gold/45',
          wide && 'md:grid md:grid-cols-12',
        )}
      >
        {image && (
          <div
            className={cn(
              'relative overflow-hidden bg-ink',
              wide ? 'md:col-span-5 md:min-h-full' : story.wide ? 'aspect-[16/8]' : 'aspect-[16/10]',
            )}
          >
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes={wide ? '(max-width: 768px) 100vw, 42vw' : '(max-width: 768px) 100vw, 33vw'}
              alt={image.alt}
              loading={index < 2 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
            <span className="absolute inset-3 border border-white/10" />
            <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center border border-white/20 bg-ink/55 text-gold-soft/90 backdrop-blur">
              <Icon size={15} />
            </span>
          </div>
        )}

        <div className={cn('flex flex-1 flex-col p-6 sm:p-7', wide && 'md:col-span-7 md:justify-center md:p-9')}>
          <div className="flex items-center gap-3">
            <span className="font-display text-sm text-gold/70">{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-7 bg-gold/35" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold/80">{story.kicker}</span>
          </div>
          <h3 className="mt-3 font-display text-[clamp(1.45rem,2.2vw,2rem)] leading-tight text-[#eef0f3]">
            {story.title}
          </h3>
          <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-mist/80">{story.text}</p>
          {story.note && (
            <p className="mt-5 max-w-[65ch] border-l border-gold/35 pl-3 text-[11px] leading-relaxed text-mist/60">{story.note}</p>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export default function AdditionalInfo() {
  return (
    <>
      <PageHero
        index="08"
        eyebrow="Дополнительная информация"
        title={
          <>
            Азов как урок{' '}
            <br />
            <span className="italic text-gold-soft">и как начало</span>
          </>
        }
        image={IMAGES.montalegre}
        imagePosition="center 42%"
        lead={
          <>
            Шесть сюжетов, которые остаются за рамками краткой хроники: древняя история донской крепости, логика
            морской стратегии, цена зимней стройки, личный путь Петра и долгая судьба Азова после 1696 года.
          </>
        }
        watermark="1696"
        compact
        meta={[
          { label: 'Сюжетов', value: '6' },
          { label: 'Период', value: 'XV век — 1774' },
          { label: 'Формат', value: 'заметки и карточки' },
        ]}
      />

      {/* ------------------------------------------------------------ STORIES */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Контекст"
              title={
                <>
                  То, что не помещается{' '}
                  <br />
                  <span className="italic text-gold-soft">в короткую хронику</span>
                </>
              }
              text={
                <p>
                  Эти материалы не повторяют основные разделы, а смотрят на события шире: от географии и экономики
                  до личного опыта царя и отдалённых последствий победы.
                </p>
              }
            />
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {ADDITIONAL_STORIES.map((story, index) => (
              <StoryCard key={story.id} story={story} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ FACTS */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <Reveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Коротко"
                title={
                  <>
                    Пять фактов,{' '}
                    <br />
                    <span className="italic text-gold-soft">которые удивляют</span>
                  </>
                }
                className="max-w-2xl"
              />
              <p className="max-w-sm text-xs leading-relaxed text-mist/65">
                Числа и даты даны по справочной литературе; там, где источники расходятся, использованы
                округлённые значения.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden border border-line/80 bg-line/80 sm:grid-cols-2 xl:grid-cols-5">
            {ADDITIONAL_FACTS.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.05} className="h-full">
                <div className="flex h-full flex-col bg-graphite p-6">
                  <p className="font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-none text-gold-soft/95">
                    {fact.value}
                  </p>
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/80">{fact.label}</p>
                  <p className="mt-3 text-xs leading-relaxed text-mist/75">{fact.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ AFTER AZOV */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Долгая история"
              title={
                <>
                  Что происходило{' '}
                  <br />
                  <span className="italic text-gold-soft">с Азовом после победы</span>
                </>
              }
              text={
                <p>
                  Взятие 1696 года не поставило точку. Азов ещё несколько раз переходил из рук в руки, пока в
                  1774 году окончательно не вошёл в состав России.
                </p>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {AZOV_AFTER.map((event, index) => (
              <Reveal key={event.year} delay={(index % 4) * 0.05} className="h-full">
                <div className="relative h-full border border-line/80 bg-panel/55 p-5 transition-colors duration-500 hover:border-gold/40">
                  <span className="absolute right-4 top-4 text-[9px] uppercase tracking-[0.18em] text-dim">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="font-display text-3xl leading-none text-gold-soft/90">{event.year}</p>
                  <h3 className="mt-4 font-display text-xl leading-snug text-silver/95">{event.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-mist/75">{event.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6 flex items-start gap-3 border border-line/70 bg-panel/35 p-5">
            <Clock3 size={16} className="mt-0.5 shrink-0 text-gold/80" />
            <p className="text-xs leading-relaxed text-mist/75">
              Для сравнения: в основной хронологии проекта показаны только ключевые вехи 1700 и 1711 годов.
              Здесь собраны менее известные эпизоды, которые объясняют, почему Азов называли «ключом» к югу.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ FLEET */}
      <section className="border-y border-line/70 bg-graphite">
        <div className="container-luxe grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Флот"
                title={
                  <>
                    Армия,{' '}
                    <br />
                    <span className="italic text-gold-soft">которую построили зимой</span>
                  </>
                }
                text={
                  <p>
                    Азовский флот не был импровизацией на воде. Его создали на берегу, в Воронеже, за несколько
                    месяцев — с верфями, мастерскими, складами и командами.
                  </p>
                }
              />
            </Reveal>

            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-line/80 bg-line/80">
              {FLEET_STATS.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.05}>
                  <div className="h-full bg-ink/80 p-5">
                    <p className="font-display text-[clamp(2rem,3.4vw,2.8rem)] leading-none text-gold-soft">{stat.value}</p>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-silver/80">{stat.label}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-dim">{stat.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <p className="mt-7 max-w-[65ch] text-xs leading-relaxed text-mist/70">
                Цифры приведены по «Военной энциклопедии» И. Д. Сытина и исследованиям по истории флота. В разных
                источниках состав флота может отличаться на несколько единиц.
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <Figure
              image={IMAGES.voronezh}
              ratio="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              caption="full"
            />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ PETER'S POLICY */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Последствия"
              title={
                <>
                  От Азова —{' '}
                  <br />
                  <span className="italic text-gold-soft">к новой России</span>
                </>
              }
              text={
                <p>
                  Азовские походы стали не только военной кампанией, но и политической школой. Они изменили
                  представления Петра о флоте, союзниках и цене реформ.
                </p>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PETER_POLICY.map((item, index) => {
              const Icon = [Landmark, Compass, Anchor][index] ?? Sparkles
              return (
                <Reveal key={item.title} delay={index * 0.07} className="h-full">
                  <article className="h-full border border-line/80 bg-panel/55 p-6 transition-colors duration-500 hover:border-gold/45 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold/80">
                        <Icon size={17} />
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.18em] text-dim">{item.years}</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl leading-tight text-silver/95">{item.title}</h3>
                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-mist/75">{item.text}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="mt-10 flex flex-col gap-5 border border-gold/25 bg-gold/[0.035] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <BookOpen size={18} className="mt-0.5 shrink-0 text-gold/80" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/85">Проверка фактов</p>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-mist/75">
                  Материалы раздела сверены по Большой российской энциклопедии, «Военной энциклопедии» Сытина,
                  работам Н. Г. Устрялова, С. М. Соловьёва, Н. И. Павленко и Е. В. Анисимова.
                </p>
              </div>
            </div>
            <Link to="/sources" className="link-arrow shrink-0">
              Все источники
              <ArrowUpRight size={13} />
            </Link>
          </Reveal>
        </div>
      </section>

      <PageNav current="/more" />
    </>
  )
}
