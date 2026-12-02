import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Check, Compass, Flag, Globe2, Scale, Ship, Swords, X } from 'lucide-react'
import { IMAGES } from '../lib/images'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { Figure } from '../components/ui/Figure'
import { PageNav } from '../components/ui/PageNav'

const AFTERMATH = [
  { year: '1696', title: '«Морским судам быть»', text: 'Боярская дума принимает решение о создании регулярного флота и большой судостроительной программе.' },
  { year: '1697–1698', title: 'Великое посольство', text: 'Пётр отправляется в Европу искать союзников и учиться морскому делу, кораблестроению и военному искусству.' },
  { year: '1698', title: 'Основание Таганрога', text: 'На Таганрогском мысу создаётся база флота и порт, который должен был закрепить Россию на Азовском море.' },
  { year: '1700', title: 'Константинопольский мир', text: 'Россия удерживает Азов, но не получает Керчь. Выход в Чёрное море остаётся закрытым.' },
  { year: '1700', title: 'Начало Северной войны', text: 'Главное направление внешней политики Петра смещается на Балтику. Азовский опыт становится фундаментом будущих реформ.' },
  { year: '1711', title: 'Азов возвращён Турции', text: 'После Прутского похода Россия теряет Азов и разрушает укрепления Таганрога. Южная победа оказывается временной.' },
  { year: '1774', title: 'Азов окончательно в России', text: 'По Кючук-Кайнарджийскому миру Азов входит в состав Российской империи.' },
]

export default function Legacy() {
  return (
    <>
      <PageHero
        index="07"
        eyebrow="Итоги и историческое значение"
        title={
          <>
            Победа,
            <br />
            <span className="italic text-gold-soft">которая научила</span>
          </>
        }
        lead={
          <>
            Азов был взят, но выход к Чёрному морю остался закрыт. Значение походов оказалось шире одной крепости:
            Россия начала строить флот, реформировать армию и иначе смотреть на своё место в мире.
          </>
        }
        image={IMAGES.medal}
        imagePosition="center 45%"
        meta={[
          { label: 'Главный итог', value: 'Азов взят в 1696 году' },
          { label: 'Долгий итог', value: 'начало регулярного флота' },
          { label: 'Граница', value: 'выход к Чёрному морю не получен' },
        ]}
      />

      {/* --------------------------------------------------------- BALANCE */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Баланс результатов"
              title={
                <>
                  Что удалось —
                  <br />
                  <span className="italic text-gold-soft">и что нет</span>
                </>
              }
              text={<p>Историки оценивают Азовские походы как первый крупный успех Петра и одновременно как незавершённую победу. Важно видеть обе стороны.</p>}
            />
          </Reveal>

          <div className="mt-11 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full border border-gold/30 bg-gold/[0.035] p-7">
                <div className="flex items-center gap-3">
                  <Check size={18} className="text-gold" />
                  <p className="text-[9px] uppercase tracking-[0.22em] text-gold/85">Достигнуто</p>
                </div>
                <ul className="mt-6 space-y-4">
                  {[
                    'Азов взят, Россия получила опорный пункт в устье Дона',
                    'Создан Азовский флот — первый опыт регулярного военного флота',
                    'Армия получила опыт осады и взаимодействия с флотом',
                    'Победа укрепила международный престиж России',
                    'Появилась программа судостроения и обучения специалистов',
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-mist/85">
                      <Check size={13} className="mt-1.5 shrink-0 text-gold/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full border border-line/80 bg-panel/60 p-7">
                <div className="flex items-center gap-3">
                  <X size={18} className="text-mist/70" />
                  <p className="text-[9px] uppercase tracking-[0.22em] text-dim">Не решено</p>
                </div>
                <ul className="mt-6 space-y-4">
                  {[
                    'Выход в Чёрное море оставался закрыт Керченским проливом',
                    'Крымское ханство и Османская империя сохранили силу',
                    'Флот был построен в спешке и оказался недолговечным',
                    'Для удержания Азова требовались новые люди, деньги и корабли',
                    'В 1711 году Азов был возвращён Турции',
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-mist/80">
                      <X size={13} className="mt-1.5 shrink-0 text-mist/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- DECISION */}
      <section className="relative overflow-hidden border-y border-line/70 bg-[#0a0c0f]">
        <div className="absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_0%,rgba(198,166,108,0.12),transparent_65%)]" />
        <div className="container-luxe relative py-20 text-center md:py-24">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold/80">20 (30) октября 1696 года</p>
            <p className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-[#f0f2f5]">
              «Морским судам
              <br />
              <span className="italic text-gold-soft">быть…»</span>
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-mist/80">
              Решение Боярской думы стало точкой отсчёта для создания регулярного военно-морского флота России.
              Азовские походы показали, зачем он нужен, — и дали первый опыт его строительства.
            </p>
            <span className="mx-auto mt-8 block h-px w-24 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- AFTERMATH */}
      <section className="section-pad">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading eyebrow="Последствия" title="Что было после Азова" />
            </Reveal>
            <Reveal delay={0.12} className="mt-6">
              <p className="text-sm leading-relaxed text-mist/80">
                Взятие крепости запустило цепочку решений, которые вышли далеко за пределы одной кампании.
                Проследите её по датам.
              </p>
            </Reveal>
            <Reveal delay={0.18} className="mt-8">
              <Figure image={IMAGES.voronezh} ratio="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 30vw" caption="short" />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="border-l border-line/80 pl-6 sm:pl-8">
              {AFTERMATH.map((item, idx) => (
                <Reveal key={item.year + item.title} delay={idx * 0.04} className="relative pb-8 last:pb-0">
                  <span className="absolute -left-[31px] top-2 h-3 w-3 rotate-45 border border-gold/50 bg-graphite sm:-left-[39px]" />
                  <div className="grid gap-2 sm:grid-cols-[90px_1fr] sm:gap-6">
                    <p className="font-display text-2xl text-gold-soft">{item.year}</p>
                    <div>
                      <h3 className="font-display text-xl leading-tight text-silver/95">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-mist/80">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- SIGNIFICANCE */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Историческое значение"
              title={
                <>
                  Три урока
                  <br />
                  <span className="italic text-gold-soft">Азовских походов</span>
                </>
              }
              align="center"
              text={<p>Походы стали не только военной кампанией, но и школой для государства. Вот три главных урока, которые вынесла Россия.</p>}
            />
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Ship,
                number: '01',
                title: 'Флот решает исход войны',
                text: 'Без блокады с моря крепость могла получать помощь бесконечно. Флот превратил осаду в победу и показал, что война на море — часть большой стратегии.',
              },
              {
                icon: Swords,
                number: '02',
                title: 'Армии нужны регулярность и единое командование',
                text: 'Опыт 1695 года ускорил военные реформы. Единое командование, инженерная подготовка и согласованность действий стали обязательными.',
              },
              {
                icon: Globe2,
                number: '03',
                title: 'Победа открывает новые вопросы',
                text: 'Азов был взят, но Чёрное море осталось недоступным. Это подтолкнуло Петра к Великому посольству, союзам и поиску новых морских путей.',
              },
            ].map((item) => (
              <RevealItem key={item.number} className="relative border border-line/80 bg-graphite p-7">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold/85">
                    <item.icon size={18} />
                  </span>
                  <span className="font-display text-4xl text-white/[0.06]">{item.number}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl leading-tight text-silver/95">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist/80">{item.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* --------------------------------------------------------- MODERN AZOV */}
      <section className="section-pad">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Figure image={IMAGES.gate} ratio="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 50vw" caption="full" />
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                eyebrow="Память"
                title={
                  <>
                    Азов
                    <br />
                    <span className="italic text-gold-soft">сегодня</span>
                  </>
                }
                text={
                  <>
                    <p>
                      Сегодня Азов — город в Ростовской области. На месте крепости сохранились земляные валы,
                      Алексеевские ворота и другие укрепления. В музеях города можно увидеть оружие, карты и
                      предметы петровской эпохи.
                    </p>
                    <p>
                      Азовские походы остаются важной частью исторической памяти: именно с них началась морская
                      история России, которая позже привела к Балтийскому флоту и Санкт-Петербургу.
                    </p>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.12} className="mt-7 flex flex-wrap gap-3">
              {['Земляные валы', 'Алексеевские ворота', 'Азовский музей-заповедник'].map((tag) => (
                <span key={tag} className="border border-line px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-mist/75">
                  {tag}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- CTA */}
      <section className="border-t border-line/70 bg-graphite">
        <div className="container-luxe py-16 md:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex items-center gap-3">
                  <Scale size={18} className="text-gold" />
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold/85">Проверьте понимание</p>
                </div>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-tight text-[#eef0f3]">
                  Десять вопросов — и вся картина кампании
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist/80">
                  Причины, даты, командующие, флот и последствия. Викторина поможет закрепить главное и покажет,
                  какие темы стоит перечитать.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-4 lg:text-right">
              <Link
                to="/quiz"
                className="group inline-flex items-center gap-3 bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14110a] transition hover:bg-gold-soft"
              >
                Пройти викторину
                <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <div className="mt-6 flex flex-wrap gap-4 text-[9px] uppercase tracking-[0.16em] text-dim lg:justify-end">
                <Link to="/sources" className="flex items-center gap-2 hover:text-gold">
                  <BookOpen size={12} /> Источники
                </Link>
                <Link to="/gallery" className="flex items-center gap-2 hover:text-gold">
                  <Compass size={12} /> Галерея
                </Link>
                <Link to="/timeline" className="flex items-center gap-2 hover:text-gold">
                  <Flag size={12} /> Хронология
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PageNav current="/legacy" />
    </>
  )
}
