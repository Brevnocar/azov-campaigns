import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowRight, Anchor, CalendarDays, Flame, Ship, Sun, Swords, Users, Wrench } from 'lucide-react'
import { IMAGES } from '../lib/images'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { Figure } from '../components/ui/Figure'
import { PageNav } from '../components/ui/PageNav'

const STEPS = [
  {
    date: '2–5 июля',
    title: 'Войска выходят к Азову',
    text: 'Передовые полки Гордона начинают осадные работы. Через несколько дней подходят корпуса Головина и Лефорта. Армия располагается южнее крепости.',
  },
  {
    date: '14–16 июля',
    title: 'Взяты Азовские каланчи',
    text: 'Русские овладевают двумя каменными башнями на берегах Дона. Цепи, перекрывавшие реку, сняты. Это самый крупный успех кампании.',
  },
  {
    date: '5 августа',
    title: 'Первый штурм отбит',
    text: 'Пехота Лефорта и казаки пытаются ворваться в крепость. Турки отбивают атаку. Потери русской стороны — около 1 500 убитыми и ранеными.',
  },
  {
    date: '25 сентября',
    title: 'Второй штурм',
    text: 'Гвардейские полки Апраксина и донские казаки захватывают часть укреплений и врываются в город, но другие части не поддерживают атаку. Приходится отступить.',
  },
  {
    date: '2 октября',
    title: 'Осада снята',
    text: 'Потери, болезни и приближение зимы заставляют Петра отдать приказ об отступлении. В каланчах оставлен гарнизон — «Новосергиевский город».',
  },
]

const REASONS = [
  {
    icon: Ship,
    title: 'Не было флота',
    text: 'Турки свободно подвозили в Азов подкрепления, оружие и продовольствие с моря. Полной блокады крепости не получилось.',
    main: true,
  },
  {
    icon: Users,
    title: 'Отсутствие единоначалия',
    text: 'Армией командовали три самостоятельных военачальника — Гордон, Головин и Лефорт. Их решения не всегда согласовывались.',
  },
  {
    icon: Wrench,
    title: 'Слабая осадная подготовка',
    text: 'Русские войска имели меньше опыта в европейской фортификации и штурме каменных крепостей, чем турки в обороне.',
  },
  {
    icon: Sun,
    title: 'Тяжёлые условия',
    text: 'Жара, нехватка воды и продовольствия, болезни и долгая осада истощали армию. Подвоз припасов был сложным.',
  },
  {
    icon: Swords,
    title: 'Активная оборона турок',
    text: 'Гарнизон совершал вылазки, а крымская и ногайская конница постоянно угрожала русским лагерям с тыла.',
  },
]

export default function FirstCampaign() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="Первый Азовский поход"
        title={
          <>
            Осада,
            <br />
            <span className="italic text-gold-soft">которая не удалась</span>
          </>
        }
        lead={
          <>
            Летом 1695 года русская армия впервые попыталась взять Азов. Город держался: у России не было флота,
            а у армии — единого командующего. Поход закончился отступлением, но стал важным уроком.
          </>
        }
        image={IMAGES.plan}
        imagePosition="center 45%"
        meta={[
          { label: 'Даты', value: 'июль — октябрь 1695' },
          { label: 'Армия', value: 'около 31 тыс. человек' },
          { label: 'Итог', value: 'осада снята' },
        ]}
      />

      {/* --------------------------------------------------------- PREPARATION */}
      <section className="section-pad">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="Подготовка"
                title={
                  <>
                    Речной путь
                    <br />
                    <span className="italic text-gold-soft">к крепости</span>
                  </>
                }
                text={
                  <>
                    <p>
                      Зимой и весной 1695 года на Дону строили струги, лодки и плоты. По ним планировали перевозить
                      войска, артиллерию и припасы. Армия шла от Москвы по Оке и Волге к Царицыну, затем сухим путём
                      к Паншину и снова по Дону — к Азову.
                    </p>
                    <p>
                      Чтобы отвлечь турок, на Днепр отправили отдельный корпус Бориса Шереметева с украинскими
                      казаками. Он должен был сковать силы противника и не дать перебросить их к Азову.
                    </p>
                    <p>
                      На бумаге план выглядел продуманным. На практике всё решили две вещи: <strong>отсутствие флота</strong>{' '}
                      и <strong>отсутствие единого командования</strong>.
                    </p>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-9 grid gap-4 sm:grid-cols-3">
              {[
                { value: '9 500', label: 'корпус Гордона', note: '43 орудия, 10 мортир' },
                { value: '7 000', label: 'корпус Головина', note: 'при нём — Пётр I' },
                { value: '13 000', label: 'корпус Лефорта', note: '44 пищали, 104 мортиры' },
              ].map((item) => (
                <div key={item.label} className="border-t border-gold/30 pt-4">
                  <p className="font-display text-2xl text-gold-soft">{item.value}</p>
                  <p className="mt-1 text-xs text-silver/85">{item.label}</p>
                  <p className="mt-1 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-dim">{item.note}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="border border-line/80 bg-panel p-7">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">Досье кампании</p>
                  <CalendarDays size={16} className="text-gold/70" />
                </div>
                <dl className="mt-5 space-y-4">
                  {[
                    ['Цель', 'Турецкая крепость Азов в устье Дона'],
                    ['Главнокомандующие', 'П. И. Гордон, А. М. Головин, Ф. Я. Лефорт'],
                    ['Роль Петра I', 'Бомбардир Преображенского полка, фактический руководитель'],
                    ['Гарнизон Азова', 'около 7 000 человек'],
                    ['Отвлекающий удар', 'корпус Б. П. Шереметева на Днепре'],
                    ['Результат', 'крепость не взята, войска отступили'],
                  ].map(([term, value]) => (
                    <div key={term} className="border-t border-line/60 pt-3">
                      <dt className="text-[9px] uppercase tracking-[0.18em] text-dim">{term}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-silver/85">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- COMMANDERS */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Командование"
              title="Три командира — одна армия"
              text={<p>Разделение командования стало одной из главных проблем кампании. Каждый корпус действовал на своём участке, но общего плана штурма не хватало.</p>}
            />
          </Reveal>

          <div className="mt-11 grid gap-6 sm:grid-cols-3">
            {[
              { image: IMAGES.gordon, name: 'Патрик Гордон', role: 'Осадные работы на юге', note: 'Шотландский генерал и военный инженер' },
              { image: IMAGES.golovin, name: 'Фёдор Головин', role: 'Корпус с Преображенским полком', note: 'При его корпусе находился Пётр I' },
              { image: IMAGES.lefort, name: 'Франц Лефорт', role: 'Направление главного удара', note: 'Командир самого крупного корпуса' },
            ].map((person, idx) => (
              <Reveal key={person.name} delay={idx * 0.08}>
                <div className="group">
                  <div className="relative aspect-[4/5] overflow-hidden border border-line/80 bg-panel">
                    <img
                      src={person.image.src}
                      srcSet={person.image.srcSet}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      alt={person.image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale-[0.35] transition-all duration-1000 group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                    <span className="absolute inset-3 border border-white/10" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-silver/95">{person.name}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-gold/75">{person.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-mist/70">{person.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <Link to="/people" className="link-arrow">
              Все участники походов
              <ArrowRight size={13} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- STEPS */}
      <section className="section-pad">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading eyebrow="Ход осады" title="Пять эпизодов лета и осени 1695 года" />
            </Reveal>
            <Reveal delay={0.1} className="mt-7 border-l border-gold/30 pl-5">
              <p className="text-sm leading-relaxed text-mist/80">
                Осада длилась почти три месяца. Русская артиллерия нанесла крепости серьёзный урон, но взять её
                так и не удалось.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-7">
              <Figure image={IMAGES.plan} ratio="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 30vw" caption="short" />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="relative border-l border-line/80 pl-6 sm:pl-8">
              {STEPS.map((step, idx) => (
                <Reveal key={step.date} delay={idx * 0.06} className="relative pb-9 last:pb-0">
                  <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-gold/50 bg-graphite sm:-left-[39px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/85">{step.date}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-silver/95">{step.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist/80">{step.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- KALANCHI */}
      <section className="relative overflow-hidden border-y border-line/70 bg-[#0a0c0f]">
        <div className="container-luxe grid gap-0 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center py-14 lg:py-20 lg:pr-16">
            <p className="eyebrow">Главный успех</p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-[#eef0f3]">
              Каланчи —
              <br />
              <span className="italic text-gold-soft">ключ к Дону</span>
            </h2>
            <div className="prose-luxe mt-6 max-w-xl">
              <p>
                14 и 16 июля 1695 года русские войска заняли две каменные башни на берегах Дона. Между ними были
                протянуты железные цепи, которые не пропускали суда к морю.
              </p>
              <p>
                Взятие каланчей стало самым значимым успехом первого похода. В них оставили гарнизон и назвали
                это место <strong>«Новосергиевским городом»</strong>. Но сама крепость Азов продолжала держаться.
              </p>
            </div>
            <Reveal delay={0.15} className="mt-7 flex items-center gap-3 border border-gold/20 bg-gold/[0.04] p-4">
              <Anchor size={18} className="shrink-0 text-gold/80" />
              <p className="text-xs leading-relaxed text-mist/80">
                Каланчи не решили судьбу Азова: турки по-прежнему могли подвозить припасы морем.
              </p>
            </Reveal>
          </Reveal>

          <Reveal className="relative min-h-[380px] overflow-hidden lg:min-h-[560px]">
            <img
              src={IMAGES.plan.src}
              srcSet={IMAGES.plan.srcSet}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={IMAGES.plan.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: 'center 38%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20 lg:bg-gradient-to-r lg:from-ink/60 lg:via-transparent lg:to-transparent" />
            <span className="absolute inset-4 border border-white/10" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">План осады</p>
              <p className="mt-2 font-display text-xl text-white/90">Траншеи, лагеря и батареи 1695–1696 годов</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- REASONS */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Причины неудачи"
              title={
                <>
                  Почему Азов
                  <br />
                  <span className="italic text-gold-soft">не пал в 1695 году</span>
                </>
              }
              text={<p>Причин было несколько, и главная из них стала очевидна самому Петру: крепость у моря нельзя взять, не имея флота.</p>}
            />
          </Reveal>

          <RevealGroup className="mt-11 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((reason) => (
              <RevealItem
                key={reason.title}
                className={`border p-6 ${reason.main ? 'border-gold/40 bg-gold/[0.04] md:col-span-2 lg:col-span-1' : 'border-line/80 bg-panel/60'}`}
              >
                <reason.icon size={18} className={reason.main ? 'text-gold' : 'text-mist/70'} />
                <h3 className="mt-5 font-display text-xl text-silver/95">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist/80">{reason.text}</p>
                {reason.main && (
                  <p className="mt-4 border-t border-gold/20 pt-3 text-[9px] uppercase tracking-[0.18em] text-gold/80">
                    Главный вывод Петра
                  </p>
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* --------------------------------------------------------- RESULT */}
      <section className="border-t border-line/70 bg-graphite">
        <div className="container-luxe py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex items-center gap-3">
                  <AlertTriangle size={18} className="text-gold" />
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold/85">Итог первого похода</p>
                </div>
                <h2 className="mt-5 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight text-[#eef0f3]">
                  Не победа, но точный диагноз
                </h2>
                <div className="prose-luxe mt-5 max-w-2xl">
                  <p>
                    Армия отступила, потеряв людей и время. Однако Пётр не отказался от цели. Уже осенью 1695 года
                    началась подготовка нового похода — и главным его условием стало создание флота.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-px border border-line/80 bg-line/80">
                {[
                  { value: '2', label: 'неудачных штурма' },
                  { value: '≈1 500', label: 'потерь за штурм 5 августа' },
                  { value: '3 000', label: 'стрельцов оставлено в каланчах' },
                  { value: '1 зима', label: 'на строительство флота' },
                ].map((item) => (
                  <div key={item.label} className="bg-graphite p-4">
                    <p className="font-display text-2xl text-gold-soft">{item.value}</p>
                    <p className="mt-1 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-dim">{item.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-line/70 pt-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <Flame size={18} className="mt-1 shrink-0 text-gold/80" />
              <p className="max-w-xl text-sm leading-relaxed text-mist/80">
                Урок 1695 года: <span className="text-silver/90">флот, единое командование и инженерная подготовка</span>{' '}
                важнее одного удачного штурма.
              </p>
            </div>
            <Link
              to="/second-campaign"
              className="group inline-flex shrink-0 items-center gap-3 bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14110a] transition hover:bg-gold-soft"
            >
              Второй поход
              <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <PageNav current="/first-campaign" />
    </>
  )
}
