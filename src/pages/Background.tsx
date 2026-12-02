import { Link } from 'react-router-dom'
import { Anchor, ArrowRight, Compass, Crosshair, Landmark, MapPin, Shield, Ship, Swords, Users } from 'lucide-react'
import { IMAGES } from '../lib/images'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { Figure } from '../components/ui/Figure'
import { PageNav } from '../components/ui/PageNav'

const REASONS = [
  {
    icon: Anchor,
    title: 'Выход к морю',
    text: 'Азов стоял в устье Дона, в 15 километрах от Азовского моря. Взяв крепость, Россия получала порт и путь к Чёрному морю.',
  },
  {
    icon: Shield,
    title: 'Безопасность юга',
    text: 'Набеги крымских татар и турок разоряли южные уезды. Азов был одной из опор враждебного влияния в Приазовье.',
  },
  {
    icon: Users,
    title: 'Союзнический долг',
    text: 'С 1686 года Россия участвовала в Священной лиге — союзе против Османской империи. Война требовала активных действий.',
  },
  {
    icon: Ship,
    title: 'Морская держава',
    text: 'Пётр понимал: без флота и порта страна не сможет ни защищать юг, ни вести торговлю на равных с Европой.',
  },
]

export default function Background() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="Предпосылки походов"
        title={
          <>
            Почему Азов
            <br />
            <span className="italic text-gold-soft">стал целью</span>
          </>
        }
        lead={
          <>
            К 1695 году Россия уже восемь лет воевала с Османской империей. Прежние походы на Крым провалились.
            Петру I нужен был новый план — и новая цель.
          </>
        }
        image={IMAGES.mapSouth}
        imagePosition="center 30%"
        meta={[
          { label: 'Война', value: 'Русско-турецкая 1686–1700' },
          { label: 'Крепость', value: 'Азов в устье Дона' },
          { label: 'Противник', value: 'Османы и Крымское ханство' },
        ]}
      />

      {/* --------------------------------------------------------- CONTEXT */}
      <section className="section-pad">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="Наследие двух неудач"
                title={
                  <>
                    Война, которую
                    <br />
                    <span className="italic text-gold-soft">не удалось выиграть</span>
                  </>
                }
                text={
                  <>
                    <p>
                      В 1686 году Россия заключила «Вечный мир» с Речью Посполитой и присоединилась к Священной лиге —
                      коалиции европейских государств против Османской империи. Обязательства перед союзниками требовали
                      от Москвы активных военных действий.
                    </p>
                    <p>
                      Правительство царевны Софьи организовало два похода на Крым — в 1687 и 1689 годах. Армия князя
                      Василия Голицына шла через безводные степи, страдала от жары, болезней и перебоев с продовольствием.
                      До Крыма она так и не дошла.
                    </p>
                    <p>
                      После свержения Софьи в 1689 году Пётр не прекратил войну, но изменил её логику. Вместо далёкого
                      Крыма он выбрал <strong>Азов</strong> — крепость ближе к русским тылам, доступную по рекам и
                      связанную с морем.
                    </p>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-3">
              {['1686 · Священная лига', '1687 · Первый Крымский поход', '1689 · Второй поход', '1694 · Решение идти на Азов'].map((item) => (
                <span key={item} className="border border-line/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-mist/80">
                  {item}
                </span>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <RevealGroup className="grid grid-cols-2 gap-4">
              <RevealItem>
                <Figure image={IMAGES.sophia} ratio="aspect-[3/4]" sizes="(max-width: 1024px) 45vw, 20vw" caption="short" />
              </RevealItem>
              <RevealItem className="mt-10">
                <Figure image={IMAGES.golitsyn} ratio="aspect-[3/4]" sizes="(max-width: 1024px) 45vw, 20vw" caption="short" />
              </RevealItem>
            </RevealGroup>
            <Reveal delay={0.2}>
              <p className="mt-5 border-l border-gold/30 pl-4 text-xs leading-relaxed text-mist/70">
                Царевна Софья и князь Василий Голицын. Крымские походы 1687 и 1689 годов не принесли успеха,
                но показали: наступление через степь требует огромных ресурсов и не даёт быстрого результата.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- FORTRESS */}
      <section className="border-y border-line/70 bg-[#0a0c0f]">
        <div className="container-luxe grid gap-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center py-14 lg:order-2 lg:py-20 lg:pl-16">
            <Reveal>
              <SectionHeading
                eyebrow="Крепость Азов"
                title={
                  <>
                    Каменная твердыня
                    <br />
                    <span className="italic text-gold-soft">у устья Дона</span>
                  </>
                }
                text={
                  <>
                    <p>
                      Азов вырос на месте древней Таны — торгового города на пути из Европы в Азию. С 1475 года им
                      владела Османская империя. К концу XVII века это была мощная крепость: каменные стены, башни,
                      рвы и земляные валы, а также две каланчи на берегах Дона, соединённые цепями.
                    </p>
                    <p>
                      В 1637 году донские казаки уже захватывали Азов и пять лет удерживали его — это событие вошло
                      в историю как <strong>«Азовское сидение»</strong>. В 1642 году, не получив поддержки Москвы,
                      они оставили город. Но пример показывал: Азов можно взять.
                    </p>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { value: '7 000', label: 'гарнизон в 1695' },
                { value: '2', label: 'каланчи на Дону' },
                { value: '15 км', label: 'до Азовского моря' },
                { value: '1475', label: 'Азов у Османов' },
              ].map((item) => (
                <div key={item.label} className="border-t border-line pt-3">
                  <p className="font-display text-2xl text-gold-soft">{item.value}</p>
                  <p className="mt-1 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-dim">{item.label}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal className="relative min-h-[360px] overflow-hidden lg:order-1 lg:min-h-[600px]">
            <img
              src={IMAGES.fortress.src}
              srcSet={IMAGES.fortress.srcSet}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={IMAGES.fortress.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent lg:bg-gradient-to-l lg:from-ink/70 lg:via-transparent lg:to-ink/30" />
            <span className="absolute inset-4 border border-white/10" />
            <div className="absolute bottom-6 left-6 right-6 max-w-md">
              <p className="text-[9px] uppercase tracking-[0.24em] text-gold/80">Современный вид</p>
              <p className="mt-2 font-display text-xl text-white/90">Земляные валы Азовской крепости</p>
              <p className="mt-2 text-[10px] leading-relaxed text-white/40">
                Фотография 2017 года. Это не реконструкция XVII века, а сохранившиеся укрепления и позднейшие постройки.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- REASONS */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Причины походов"
              title={
                <>
                  Четыре причины
                  <br />
                  <span className="italic text-gold-soft">идти на Азов</span>
                </>
              }
              text={<p>Цели кампании были связаны между собой: военная победа должна была открыть путь к морю, торговле и безопасности границ.</p>}
            />
          </Reveal>

          <RevealGroup className="mt-12 grid gap-px overflow-hidden border border-line/80 bg-line/80 sm:grid-cols-2">
            {REASONS.map((reason, idx) => (
              <RevealItem key={reason.title} className="bg-graphite p-7 sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold/85">
                    <reason.icon size={18} />
                  </span>
                  <span className="font-display text-4xl text-white/[0.06]">0{idx + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-silver/95">{reason.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist/80">{reason.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* --------------------------------------------------------- NOT CRIMEA */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="Стратегический выбор"
                  title={
                    <>
                      Почему не Крым,
                      <br />
                      <span className="italic text-gold-soft">а Азов?</span>
                    </>
                  }
                  text={
                    <p>
                      Крымские походы показали: степь — плохой союзник. Армия теряла людей от жажды и болезней,
                      а татарская конница легко уходила от удара. Азов лежал на речном пути, и его можно было
                      осаждать, опираясь на Дон.
                    </p>
                  }
                />
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: Compass,
                  tag: '1687 и 1689',
                  title: 'Крымские походы',
                  points: ['Долгий путь через безводные степи', 'Трудности со снабжением', 'Татарская конница избегает боя', 'Нет выхода к морю даже при успехе'],
                  bad: true,
                },
                {
                  icon: Crosshair,
                  tag: '1695 и 1696',
                  title: 'Азовские походы',
                  points: ['Ближе к базам снабжения', 'Путь по Оке, Волге и Дону', 'Можно блокировать с реки и моря', 'Взятие даёт порт и флот'],
                  bad: false,
                },
              ].map((block, idx) => (
                <Reveal key={block.title} delay={idx * 0.1} className="h-full">
                  <div className={`h-full border p-6 ${block.bad ? 'border-line/80 bg-panel/60' : 'border-gold/30 bg-panel'}`}>
                    <div className="flex items-center justify-between">
                      <block.icon size={18} className={block.bad ? 'text-mist' : 'text-gold'} />
                      <span className="text-[9px] uppercase tracking-[0.18em] text-dim">{block.tag}</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl text-silver/95">{block.title}</h3>
                    <ul className="mt-4 space-y-2.5">
                      {block.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-xs leading-relaxed text-mist/80">
                          <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${block.bad ? 'bg-mist/50' : 'bg-gold/80'}`} />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- FORCES */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Расстановка сил"
              title="Кто с кем воевал"
              text={<p>Азовские походы были частью большой войны. Россия действовала в союзе с украинскими казаками и калмыками, а Османская империя опиралась на Крымское ханство.</p>}
            />
          </Reveal>

          <div className="mt-11 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full border border-gold/25 bg-panel p-7">
                <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">Русское государство</p>
                <h3 className="mt-3 font-display text-2xl text-silver/95">Наступающая сторона</h3>
                <ul className="mt-5 space-y-3 text-sm text-mist/85">
                  {[
                    'Регулярные полки: Преображенский, Семёновский, Лефортов',
                    'Стрельцы, солдатские полки «нового строя», дворянская конница',
                    'Донские казаки и калмыцкая конница',
                    'Украинские казацкие полки гетмана Мазепы — на Днепре',
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full border border-line/80 bg-panel/60 p-7">
                <p className="text-[9px] uppercase tracking-[0.22em] text-dim">Османская империя</p>
                <h3 className="mt-3 font-display text-2xl text-silver/95">Обороняющаяся сторона</h3>
                <ul className="mt-5 space-y-3 text-sm text-mist/85">
                  {[
                    'Турецкий гарнизон Азова — около 7 тысяч человек в 1695 году',
                    'Крепостная артиллерия и каменные укрепления',
                    'Крымская татарская конница, действовавшая вне крепости',
                    'Турецкий флот, подвозивший подкрепления и припасы морем',
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mist/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-8 flex items-start gap-4 border-l border-gold/40 bg-white/[0.02] p-5">
            <Landmark size={18} className="mt-0.5 shrink-0 text-gold/80" />
            <p className="text-xs leading-relaxed text-mist/75">
              <span className="font-semibold text-silver/90">Важно:</span> в 1695 году русская армия уступала туркам
              в опыте осады крепостей и не имела флота. Именно эти два обстоятельства станут главными уроками кампании.
            </p>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- MAP */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <div className="relative border border-line/80 bg-panel p-3">
              <div className="relative overflow-hidden">
                <img
                  src={IMAGES.mapUkraine.src}
                  srcSet={IMAGES.mapUkraine.srcSet}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  alt={IMAGES.mapUkraine.alt}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1">
                <p className="text-[10px] uppercase tracking-[0.16em] text-mist/80">Карта 1696 года · Брюс и Менгден</p>
                <p className="text-[9px] uppercase tracking-[0.16em] text-dim">Wikimedia Commons</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Театр военных действий"
                title={
                  <>
                    Дон, степь
                    <br />
                    <span className="italic text-gold-soft">и море</span>
                  </>
                }
                text={
                  <p>
                    Главный маршрут шёл от Воронежа вниз по Дону к Черкасску и Азову. На Днепре действовал
                    отвлекающий отряд Шереметева, а флот должен был закрыть выход из Дона в Азовское море.
                  </p>
                }
              />
            </Reveal>
            <Reveal delay={0.15} className="mt-7 space-y-4">
              {[
                { icon: MapPin, label: 'Азов', text: 'Турецкая крепость в устье Дона — главная цель.' },
                { icon: Ship, label: 'Воронеж', text: 'Верфь, где зимой 1695/96 года строили флот.' },
                { icon: Swords, label: 'Днепр', text: 'Направление отвлекающего удара Шереметева.' },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 border-t border-line/70 pt-4">
                  <item.icon size={16} className="mt-1 shrink-0 text-gold/80" />
                  <div>
                    <p className="text-sm font-semibold text-silver/90">{item.label}</p>
                    <p className="text-xs leading-relaxed text-mist/75">{item.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.2} className="mt-7">
              <Link to="/gallery" className="link-arrow">
                Рассмотреть карты и гравюры
                <ArrowRight size={13} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <PageNav current="/background" />
    </>
  )
}
