import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, ExternalLink, FileText, Landmark, ShieldCheck } from 'lucide-react'
import { IMAGES, type ImageAsset } from '../lib/images'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { PageNav } from '../components/ui/PageNav'
import { cn } from '../lib/cn'

const TEXT_SOURCES = [
  {
    icon: BookOpen,
    group: 'Справочные издания',
    note: 'Краткие проверенные справки по датам, терминам и участникам.',
    items: [
      {
        title: 'Большая российская энциклопедия',
        detail: 'Статья «Азовские походы 1695–96». Т. 1. М., 2005.',
      },
      {
        title: 'Военная энциклопедия',
        detail: 'Под ред. К. И. Величко, В. Ф. Новицкого и др. Т. 1. СПб., 1911–1915. Статьи «Азовский флот», «Азовские походы».',
      },
      {
        title: 'Советская историческая энциклопедия',
        detail: 'Т. 1. М., 1961. Статья «Азовские походы 1695–1696».',
      },
    ],
  },
  {
    icon: Landmark,
    group: 'Исследования',
    note: 'Работы, по которым сверялись последовательность событий и оценки кампаний.',
    items: [
      {
        title: 'Н. Г. Устрялов. История царствования Петра Великого',
        detail: 'Т. 2. СПб., 1858. Подробное изложение Азовских походов по документам XVII века.',
      },
      {
        title: 'С. М. Соловьёв. История России с древнейших времён',
        detail: 'Т. 14–15. СПб., 1864–1866. Внешняя политика России и война с Турцией.',
      },
      {
        title: 'М. М. Богословский. Пётр I: Материалы для биографии',
        detail: 'Т. 1. М., 1940. Детальная реконструкция первого периода правления.',
      },
      {
        title: 'Н. И. Павленко. Пётр Великий',
        detail: 'М.: Молодая гвардия, 1990. Серия «Жизнь замечательных людей».',
      },
      {
        title: 'Е. В. Анисимов. Пётр Первый',
        detail: 'М.: Молодая гвардия, 2009. Современный обзор биографии и реформ.',
      },
    ],
  },
  {
    icon: FileText,
    group: 'Исторические источники',
    note: 'Свидетельства участников и документы, на которые опираются исследователи.',
    items: [
      {
        title: 'Дневник Патрика Гордона',
        detail: 'Записи шотландского генерала на русской службе. Один из важнейших источников об осаде 1695 года.',
      },
      {
        title: 'Письма и бумаги императора Петра Великого',
        detail: 'Т. 1. СПб., 1887. Письма и указы, связанные с подготовкой и проведением походов.',
      },
      {
        title: 'Походные журналы Петра I',
        detail: 'Записи о передвижении войск и действиях флота в 1695–1696 годах, опубликованные в сборниках документов.',
      },
    ],
  },
]

const ONLINE = [
  {
    title: 'Большая российская энциклопедия',
    href: 'https://bigenc.ru/',
    note: 'Справочные статьи по истории России и военному делу.',
  },
  {
    title: 'Wikimedia Commons',
    href: 'https://commons.wikimedia.org/',
    note: 'Оцифрованные гравюры, карты и портреты; там же указаны лицензии оригиналов.',
  },
  {
    title: 'Государственный исторический музей',
    href: 'https://shm.ru/',
    note: 'Коллекции, в которых хранятся гравюры и медали эпохи Петра I.',
  },
]

function licenseTone(license: string) {
  if (license.startsWith('CC BY-SA')) return 'border-sky-300/30 text-sky-200/80'
  return 'border-emerald-300/25 text-emerald-200/75'
}

function CreditCard({ image }: { image: ImageAsset }) {
  return (
    <li className="flex gap-4 border border-line/70 bg-panel/45 p-4 transition-colors duration-500 hover:border-line">
      <div className="h-20 w-16 shrink-0 overflow-hidden border border-line/70 bg-ink">
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes="64px"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="font-display text-base leading-snug text-silver/95">{image.title}</p>
          <span className={cn('shrink-0 border px-2 py-0.5 text-[8px] uppercase tracking-[0.12em]', licenseTone(image.license))}>
            {image.license}
          </span>
        </div>
        <p className="mt-1 text-[10px] leading-relaxed text-mist/70">
          {image.author}
          {image.date ? ` · ${image.date}` : ''}
        </p>
        <a
          href={image.page}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold/80 transition hover:text-gold-soft"
        >
          Wikimedia Commons
          <ExternalLink size={10} />
        </a>
      </div>
    </li>
  )
}

export default function Sources() {
  const images = Object.values(IMAGES).slice().sort((a, b) => a.title.localeCompare(b.title, 'ru'))

  return (
    <>
      <PageHero
        index="10"
        eyebrow="Источники и лицензии"
        title={
          <>
            На чём построен
            <br />
            <span className="italic text-gold-soft">этот рассказ</span>
          </>
        }
        lead={
          <>
            Проект опирается на академические справочники, исследования и опубликованные источники. Все изображения
            взяты из открытых коллекций, а их автор, дата и лицензия указаны рядом с каждой иллюстрацией.
          </>
        }
        watermark="1695"
        compact
        meta={[
          { label: 'Текстовые источники', value: '11 изданий' },
          { label: 'Изображения', value: `${images.length} файлов` },
          { label: 'Лицензии', value: 'PD · CC BY-SA · OFL' },
        ]}
      />

      {/* ------------------------------------------------------------ TEXT SOURCES */}
      <section className="section-pad">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Библиография"
              title={
                <>
                  Книги и публикации,
                  <br />
                  <span className="italic text-gold-soft">на которые мы опирались</span>
                </>
              }
              text={
                <p>
                  Список не претендует на полноту: это минимальный набор изданий, достаточный для школьного
                  проекта. Даты и названия сверялись по нескольким источникам, а расхождения отмечены в тексте.
                </p>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {TEXT_SOURCES.map((group, groupIndex) => (
              <Reveal key={group.group} delay={groupIndex * 0.07}>
                <div className="h-full border border-line/80 bg-panel/50">
                  <div className="flex items-center gap-3 border-b border-line/70 px-5 py-4">
                    <span className="flex h-9 w-9 items-center justify-center border border-gold/25 text-gold/80">
                      <group.icon size={15} />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/85">{group.group}</p>
                      <p className="mt-0.5 text-[10px] leading-relaxed text-dim">{group.note}</p>
                    </div>
                  </div>
                  <ul className="divide-y divide-line/50">
                    {group.items.map((item) => (
                      <li key={item.title} className="px-5 py-4">
                        <p className="text-sm leading-snug text-silver/90">{item.title}</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-mist/65">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="grid gap-px overflow-hidden border border-line/80 bg-line/80 sm:grid-cols-3">
              {ONLINE.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-panel/70 p-5 transition-colors duration-500 hover:bg-panel"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-silver/90">{item.title}</p>
                    <ArrowUpRight size={13} className="mt-1 shrink-0 text-dim transition group-hover:text-gold" />
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-mist/65">{item.note}</p>
                  <p className="mt-3 text-[9px] uppercase tracking-[0.16em] text-gold/70">Открыть сайт</p>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ IMAGE CREDITS */}
      <section className="border-y border-line/70 bg-[#0a0c0f] section-pad">
        <div className="container-luxe">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Изображения"
                title={
                  <>
                    Авторы, даты
                    <br />
                    <span className="italic text-gold-soft">и лицензии</span>
                  </>
                }
                className="max-w-2xl"
              />
              <p className="max-w-sm text-xs leading-relaxed text-mist/70">
                Для сайта изображения переведены в WebP и уменьшены. Оригиналы и полные сведения о правах
                доступны по ссылкам на Wikimedia Commons.
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {images.map((image) => (
                <CreditCard key={image.id} image={image} />
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-8 flex items-start gap-3 border border-line/70 bg-panel/40 p-5">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-gold/80" />
            <p className="text-xs leading-relaxed text-mist/80">
              Большинство исторических гравюр и портретов находятся в общественном достоянии. Современные
              фотографии Азовской крепости распространяются по лицензиям CC BY-SA 3.0 и CC BY-SA 4.0: при
              повторном использовании нужно указать автора и сохранить ту же лицензию.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ METHOD */}
      <section className="section-pad">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Методика"
                title={
                  <>
                    Как проверялись
                    <br />
                    <span className="italic text-gold-soft">факты</span>
                  </>
                }
                text={
                  <p>
                    История Азовских походов известна по документам, но в популярных пересказах встречаются
                    расхождения. Ниже — правила, которых придерживается проект.
                  </p>
                }
              />
            </Reveal>
            <Reveal delay={0.12} className="mt-8 border border-gold/25 bg-gold/[0.035] p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/85">Важное примечание</p>
              <p className="mt-2 text-xs leading-relaxed text-mist/80">
                Мы не приводим вымышленных речей и цитат. Все прямые формулировки, показанные как цитаты,
                являются общепринятыми историческими выражениями эпохи, а не реконструкцией разговоров.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-4">
              {[
                {
                  title: 'Даты — по старому стилю',
                  text: 'Основные даты даны по юлианскому календарю, который действовал в России до 1918 года. Если нужен новый стиль, он указывается в скобках. Например, решение о флоте — 20 (30) октября 1696 года.',
                },
                {
                  title: 'Численность — приблизительная',
                  text: 'Сведения о составе армий и потерях в источниках различаются. В проекте указаны округлённые цифры, принятые в справочной литературе: около 31 тыс. в 1695 году и около 75 тыс. в 1696-м.',
                },
                {
                  title: 'Иллюстрации отделены от документов',
                  text: 'Гравюры и картины XVII–XIX веков могут быть парадными или романтизированными. В подписях указано, является ли изображение современным событию, поздней иллюстрацией или фотографией нашего времени.',
                },
                {
                  title: 'Портреты не всегда прижизненные',
                  text: 'Некоторые портреты участников созданы значительно позже. Это не делает их бесполезными, но они не рассматриваются как точное документальное свидетельство внешности.',
                },
                {
                  title: 'Спорные эпизоды обозначены',
                  text: 'Например, обстоятельства выдачи Якова Янсена и точное число турецких орудий в Азове трактуются по-разному. В тексте используются наиболее осторожные формулировки.',
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <li className="flex gap-5 border border-line/70 bg-panel/40 p-5">
                    <span className="font-display text-2xl leading-none text-gold/70">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="font-display text-lg leading-snug text-silver/95">{item.title}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-mist/75">{item.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ LICENSE SUMMARY */}
      <section className="border-t border-line/70 bg-graphite">
        <div className="container-luxe py-14 md:py-18">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                label: 'Public Domain',
                text: 'Исторические гравюры, карты и портреты. Можно использовать без ограничений, сохраняя уважение к авторству.',
              },
              {
                label: 'CC BY-SA 3.0 / 4.0',
                text: 'Современные фотографии. Требуют указания автора, ссылки на лицензию и распространения производных работ на тех же условиях.',
              },
              {
                label: 'SIL Open Font License',
                text: 'Шрифты Cormorant Garamond и Manrope. Свободно используются на сайте; исходные файлы распространяются по OFL.',
              },
            ].map((item) => (
              <div key={item.label} className="border border-line/70 bg-panel/45 p-5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold/80">{item.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-mist/75">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-line/70 pt-6 sm:flex-row sm:items-center">
            <p className="text-[10px] uppercase tracking-[0.16em] text-dim">
              Учебный проект · изображения из открытых коллекций
            </p>
            <Link to="/gallery" className="link-arrow">
              Вернуться в галерею
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      <PageNav current="/sources" />
    </>
  )
}
