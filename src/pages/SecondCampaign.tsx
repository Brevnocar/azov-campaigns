import { Link } from 'react-router-dom'
import { Anchor, ArrowRight, Award, Check, Compass, Flag, Hammer, ShieldCheck, Ship, Swords, Waves } from 'lucide-react'
import { IMAGES } from '../lib/images'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { Figure } from '../components/ui/Figure'
import { PageNav } from '../components/ui/PageNav'

const STEPS = [
  {
    date: '15 марта — май',
    title: 'Армия и флот идут на юг',
    text: 'Сухопутные силы Шеина выступают из Москвы через Воронеж. Галеры, построенные в разобранном виде, собирают на месте. 27 мая Пётр с 22 галерами впервые выходит в Азовское море.',
  },
  {
    date: '7 июня',
    title: 'Начинается осада',
    text: 'Главные силы Шеина подходят к Азову и занимают прошлогодние траншеи, которые турки не разрушили. Флот и укрепления на Дону блокируют подвоз припасов.',
  },
  {
    date: '10 и 24 июня',
    title: 'Атаки татар отбиты',
    text: 'Крымская конница и кубанские ногайцы пытаются напасть на русские лагеря и обозы. Русская конница отбрасывает их к реке Кагальник.',
  },
  {
    date: '23 июня — 17 июля',
    title: 'Подвижный вал и внешние бастионы',
    text: 'Русские сооружают подвижный земляной вал, чтобы безопасно подойти к крепости. 15–17 июля казаки захватывают внешний вал и два бастиона, после чего турки отходят в каменную крепость.',
  },
  {
    date: '18–19 июля',
    title: 'Капитуляция Азова',
    text: '18 июля начинаются переговоры, 19 июля гарнизон около 3 700 человек покидает крепость. Русские получают около 136 орудий. 20 июля сдаётся Лютик.',
  },
]

export default function SecondCampaign() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Второй Азовский поход"
        title={
          <>
            Год,
            <br />
            <span className="italic text-gold-soft">изменивший исход</span>
          </>
        }
        lead={
          <>
            За одну зиму Пётр построил флот, а Алексей Шеин получил единое командование армией. В июле 1696 года
            Азов пал. Это была первая крупная победа русской армии и флота над Османской империей.
          </>
        }
        image={IMAGES.azovView}
        imagePosition="center 35%"
        meta={[
          { label: 'Даты', value: 'март — сентябрь 1696' },
          { label: 'Армия', value: 'около 75 тыс. человек' },
          { label: 'Итог', value: 'Азов взят 19 июля' },
        ]}
      />

      {/* --------------------------------------------------------- FIXES */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Работа над ошибками"
              title={
                <>
                  Три решения,
                  <br />
                  <span className="italic text-gold-soft">которые всё изменили</span>
                </>
              }
              text={<p>После неудачи 1695 года Пётр не просто повторил поход. Он изменил его подготовку — и именно это принесло победу.</p>}
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Ship,
                number: '01',
                title: 'Флот',
                text: 'В Воронеже за зиму построили корабли, галеры и транспортные струги. Флот должен был закрыть Азову выход к морю.',
                note: '23 галеры · 2 корабля · 4 брандера · около 1 300 стругов',
              },
              {
                icon: ShieldCheck,
                number: '02',
                title: 'Единое командование',
                text: 'Сухопутную армию возглавил Алексей Шеин. Больше не было трёх равноправных командиров, чьи решения расходились.',
                note: '75 тыс. человек · три дивизии под общим руководством',
              },
              {
                icon: Hammer,
                number: '03',
                title: 'Осадная подготовка',
                text: 'Гордон и другие инженеры организовали траншеи, батареи и подвижный вал. Армия училась вести осаду по европейским правилам.',
                note: 'укрепления · батареи · согласованный штурм',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="group relative h-full border border-line/80 bg-panel p-7 transition-colors duration-500 hover:border-gold/40">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold/85">
                      <item.icon size={18} />
                    </span>
                    <span className="font-display text-4xl text-white/[0.06]">{item.number}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-silver/95">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist/80">{item.text}</p>
                  <p className="mt-5 border-t border-line/70 pt-3 text-[9px] uppercase leading-relaxed tracking-[0.16em] text-gold/70">
                    {item.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- FLEET */}
      <section className="border-y border-line/70 bg-[#0a0c0f]">
        <div className="container-luxe grid gap-0 lg:grid-cols-12">
          <Reveal className="relative min-h-[380px] overflow-hidden lg:col-span-7 lg:min-h-[620px]">
            <img
              src={IMAGES.korb.src}
              srcSet={IMAGES.korb.srcSet}
              sizes="(max-width: 1024px) 100vw, 58vw"
              alt={IMAGES.korb.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-ink/10 lg:to-ink/80" />
            <span className="absolute inset-4 border border-white/10" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">Гравюра · 1700</p>
              <p className="mt-2 font-display text-xl text-white/90">Русский флот под Азовом. Иоганн Георг Корб</p>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center py-14 lg:col-span-5 lg:py-20 lg:pl-14">
            <Reveal>
              <SectionHeading
                eyebrow="Главное новшество"
                title={
                  <>
                    Флот,
                    <br />
                    <span className="italic text-gold-soft">построенный за зиму</span>
                  </>
                }
                text={
                  <>
                    <p>
                      Осенью 1695 года Пётр приказал строить флот. Главной верфью стал Воронеж на реке Воронеж.
                      Из Голландии привезли образец галеры, а весной 1696 года суда уже спускали на воду.
                    </p>
                    <p>
                      Первой была галера <strong>«Принципиум»</strong>. Её капитаном стал сам царь под именем
                      Петра Алексеева. Флот перекрыл устье Дона и лишил Азов морской поддержки.
                    </p>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-8 grid grid-cols-2 gap-4">
              {[
                { value: '2', label: '36-пушечных корабля' },
                { value: '23', label: 'галеры' },
                { value: '4', label: 'брандера' },
                { value: '~1 300', label: 'стругов и лодок' },
              ].map((item) => (
                <div key={item.label} className="border-t border-line pt-3">
                  <p className="font-display text-2xl text-gold-soft">{item.value}</p>
                  <p className="mt-1 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-dim">{item.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- SHIP ILLUSTRATIONS */}
      <section className="section-pad">
        <div className="container-luxe">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="Корабли кампании"
                  title="Чем воевал Азовский флот"
                  text={<p>Флот 1696 года был небольшим и разнородным, но он решил главную задачу: блокировал крепость с моря.</p>}
                />
              </Reveal>
              <Reveal delay={0.12} className="mt-8">
                <Link to="/gallery" className="link-arrow">
                  Рассмотреть флот в галерее
                  <ArrowRight size={13} />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <Reveal>
                  <Figure image={IMAGES.ship} ratio="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 28vw" caption="full" />
                </Reveal>
                <Reveal delay={0.08} className="sm:mt-10">
                  <Figure image={IMAGES.galley} ratio="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 28vw" caption="full" />
                </Reveal>
              </div>
              <Reveal delay={0.15} className="mt-7 border border-line/80 bg-panel p-6">
                <div className="flex items-start gap-4">
                  <Compass size={18} className="mt-1 shrink-0 text-gold/80" />
                  <p className="text-sm leading-relaxed text-mist/80">
                    Корабли строились в спешке и из сырого леса, поэтому не все оказались долговечными. Но в 1696 году
                    они выполнили свою задачу: турки не смогли прорваться к Азову.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- STEPS */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Ход кампании"
              title={
                <>
                  От Воронежа
                  <br />
                  <span className="italic text-gold-soft">до капитуляции Азова</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="space-y-0">
                {STEPS.map((step, idx) => (
                  <Reveal key={step.date} delay={idx * 0.05}>
                    <div className="grid gap-4 border-t border-line/80 py-6 sm:grid-cols-[150px_1fr] sm:gap-8">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/85">{step.date}</p>
                        <span className="mt-3 hidden h-px w-8 bg-gold/40 sm:block" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl leading-tight text-silver/95">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-mist/80">{step.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <Reveal>
                <div className="relative overflow-hidden border border-gold/25 bg-gold/[0.04] p-7">
                  <Waves size={20} className="text-gold" />
                  <h3 className="mt-5 font-display text-2xl leading-tight text-silver/95">Море впервые работает на Россию</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist/80">
                    27 мая 1696 года русские галеры вышли из Дона в Азовское море. Это был не просто манёвр:
                    Россия впервые использовала флот для блокады крепости.
                  </p>
                  <p className="mt-5 border-t border-gold/20 pt-4 font-display text-3xl text-gold-soft">27 мая 1696</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-dim">Первый выход в Азовское море</p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="mt-6">
                <Figure image={IMAGES.medal} ratio="aspect-[2/1]" sizes="(max-width: 1024px) 100vw, 30vw" caption="short" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- CAPITULATION */}
      <section className="section-pad">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Figure image={IMAGES.krekshin} ratio="aspect-[3/4]" sizes="(max-width: 1024px) 100vw, 38vw" caption="full" />
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="19 июля 1696 года"
                title={
                  <>
                    Крепость
                    <br />
                    <span className="italic text-gold-soft">капитулировала</span>
                  </>
                }
                text={
                  <>
                    <p>
                      После потери внешнего вала и постоянных обстрелов турки начали переговоры. Гарнизону разрешили
                      покинуть город с личным оружием и имуществом. Русские получили около 136 орудий.
                    </p>
                    <p>
                      Пётр настоял на выдаче голландского моряка Якова Янсена, который во время первого похода
                      перешёл к туркам и принял ислам. Его выдали и позже казнили.
                    </p>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.12} className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Check, text: 'Азов занят русскими войсками' },
                { icon: Check, text: '20 июля сдался Лютик' },
                { icon: Check, text: 'Захвачено около 136 орудий' },
                { icon: Check, text: 'Начато укрепление Азова' },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3 border-t border-line/70 pt-3">
                  <item.icon size={14} className="mt-1 shrink-0 text-gold/80" />
                  <p className="text-sm text-mist/85">{item.text}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.2} className="mt-7 flex items-start gap-3">
              <Anchor size={16} className="mt-1 shrink-0 text-gold/70" />
              <p className="text-xs leading-relaxed text-mist/70">
                27 июля 1696 года для будущей базы флота выбрали Таганрогский мыс. Через два года там основали Таганрог.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- TRIUMPH */}
      <section className="relative overflow-hidden border-y border-line/70 bg-[#0a0c0f]">
        <div className="container-luxe grid gap-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center py-14 lg:py-20 lg:pr-16">
            <Reveal>
              <p className="eyebrow">Триумф</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.04] text-[#eef0f3]">
                30 сентября 1696 года
                <br />
                <span className="italic text-gold-soft">победители входят в Москву</span>
              </h2>
              <div className="prose-luxe mt-6 max-w-xl">
                <p>
                  Войска проходят через триумфальные ворота. Пётр идёт пешком вместе с Преображенским полком.
                  Алексей Шеин получает чин генералиссимуса — первый в истории России.
                </p>
                <p>
                  Победа была отмечена медалями и наградами. Но главное решение было впереди: через месяц
                  Боярская дума объявит о создании регулярного флота.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                {['Генералиссимус А. С. Шеин', 'Медали участникам', 'Триумфальные ворота'].map((tag) => (
                  <span key={tag} className="border border-gold/25 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-gold-soft/85">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="relative min-h-[360px] overflow-hidden lg:min-h-[560px]">
            <img
              src={IMAGES.montalegre.src}
              srcSet={IMAGES.montalegre.srcSet}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={IMAGES.montalegre.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: 'center 55%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-ink/70 lg:via-transparent lg:to-transparent" />
            <span className="absolute inset-4 border border-white/10" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">Гравюра · около 1700</p>
              <p className="mt-2 font-display text-xl text-white/90">Азов после осады 1696 года. Монталегре</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- WHY IT WORKED */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Почему получилось"
              title="Флот, армия и единый замысел"
              text={<p>В 1696 году флот и сухопутная армия действовали вместе. Именно это взаимодействие стало главным военным уроком кампании.</p>}
            />
          </Reveal>

          <RevealGroup className="mt-11 grid gap-px overflow-hidden border border-line/80 bg-line/80 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Ship, title: 'Блокада', text: 'Флот закрыл подходы с моря. Турки не могли подвозить припасы и подкрепления.' },
              { icon: Flag, title: 'Единое командование', text: 'Шеин отвечал за армию, Лефорт — за флот, Пётр — за общий план.' },
              { icon: Swords, title: 'Согласованный штурм', text: 'Осадные работы, артиллерия и действия казаков были связаны между собой.' },
              { icon: Award, title: 'Политический результат', text: 'Азов стал базой флота и символом первой победы молодого царя.' },
            ].map((item) => (
              <RevealItem key={item.title} className="bg-graphite p-6">
                <item.icon size={18} className="text-gold/80" />
                <h3 className="mt-5 font-display text-xl text-silver/95">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist/75">{item.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-line/70 pt-8 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-mist/80">
              Победа под Азовом ещё не открыла Россию для Чёрного моря, но показала: страна способна строить флот
              и побеждать сильного противника.
            </p>
            <Link
              to="/legacy"
              className="group inline-flex shrink-0 items-center gap-3 bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14110a] transition hover:bg-gold-soft"
            >
              Итоги и значение
              <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <PageNav current="/second-campaign" />
    </>
  )
}
