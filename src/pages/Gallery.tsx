import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Expand, Info } from 'lucide-react'
import { GALLERY, type GalleryCategory } from '../data/content'
import { IMAGES, type ImageAsset } from '../lib/images'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { Lightbox } from '../components/ui/Lightbox'
import { PageNav } from '../components/ui/PageNav'
import { cn } from '../lib/cn'

const FILTERS: Array<'Все' | GalleryCategory> = ['Все', 'Сражения', 'Карты', 'Флот', 'Портреты', 'Крепость']

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Все')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (filter === 'Все' ? GALLERY : GALLERY.filter((item) => item.category === filter)),
    [filter],
  )

  const images: ImageAsset[] = useMemo(
    () => filtered.map((item) => IMAGES[item.imageKey]),
    [filtered],
  )

  return (
    <>
      <PageHero
        index="06"
        eyebrow="Карты и иллюстрации"
        title={
          <>
            Азов
            <br />
            <span className="italic text-gold-soft">в изображениях</span>
          </>
        }
        lead={
          <>
            Гравюры XVII–XIX веков, карты, портреты и современные фотографии крепости. Изображения подобраны так,
            чтобы показать событие с разных точек зрения — от торжественной гравюры до документальной карты.
          </>
        }
        image={IMAGES.montalegre}
        imagePosition="center 50%"
        meta={[
          { label: 'В коллекции', value: '18 изображений' },
          { label: 'Период', value: '1696–2017' },
          { label: 'Лицензии', value: 'PD и CC BY-SA' },
        ]}
      />

      <section className="border-b border-line/70 bg-ink/95">
        <div className="container-luxe sticky top-[76px] z-30 -mx-0 bg-ink/90 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            <span className="mr-2 hidden shrink-0 text-[9px] uppercase tracking-[0.22em] text-dim sm:block">Фильтр</span>
            {FILTERS.map((item) => {
              const count = item === 'Все' ? GALLERY.length : GALLERY.filter((entry) => entry.category === item).length
              return (
                <button
                  key={item}
                  onClick={() => {
                    setFilter(item)
                    setOpenIndex(null)
                  }}
                  className={cn(
                    'shrink-0 border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300',
                    filter === item
                      ? 'border-gold/60 bg-gold/10 text-gold-soft'
                      : 'border-line/80 text-mist/70 hover:border-line hover:text-silver',
                  )}
                >
                  {item} <span className="ml-1 text-[8px] text-dim">{count}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="container-luxe">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-[0.22em] text-gold/80">{filter === 'Все' ? 'Вся коллекция' : filter}</p>
              <p className="mt-1 font-display text-2xl text-silver/90">{filtered.length} изображений</p>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed text-mist/60">
              Нажмите на изображение, чтобы открыть его полностью и прочитать подпись с автором, датой и лицензией.
            </p>
          </div>

          <div key={filter} className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 2xl:columns-4">
            {filtered.map((item, idx) => {
              const image = IMAGES[item.imageKey]
              return (
                <motion.figure
                  key={`${item.imageKey}-${item.label}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.035, 0.4), ease: [0.22, 1, 0.36, 1] }}
                  className="mb-5 break-inside-avoid"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(idx)}
                    className="group block w-full text-left"
                    aria-label={`Открыть изображение: ${item.label}`}
                  >
                    <div className="relative overflow-hidden border border-line/80 bg-panel">
                      <div className={image.landscape ? 'aspect-[4/3]' : 'aspect-[3/4]'}>
                        <img
                          src={image.src}
                          srcSet={image.srcSet}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
                          alt={image.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                      <span className="absolute inset-2 border border-white/10" />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-ink/50 text-silver/80 opacity-0 backdrop-blur transition group-hover:opacity-100">
                        <Expand size={13} />
                      </span>
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.2em] text-gold/80">{item.category}</p>
                          <p className="mt-1 font-display text-lg leading-tight text-white/95">{item.label}</p>
                        </div>
                        <p className="mb-0.5 shrink-0 text-[8px] uppercase tracking-[0.14em] text-white/50">{item.period.split('·')[0]}</p>
                      </div>
                    </div>
                    <figcaption className="mt-2.5 flex items-start justify-between gap-3">
                      <p className="text-[10px] leading-relaxed text-mist/70">
                        {image.author}
                        {image.date ? ` · ${image.date}` : ''}
                      </p>
                      <ArrowUpRight size={12} className="mt-0.5 shrink-0 text-dim transition group-hover:text-gold" />
                    </figcaption>
                  </button>
                </motion.figure>
              )
            })}
          </div>

          <Reveal className="mt-6 flex items-start gap-3 border border-line/70 bg-panel/40 p-5">
            <Info size={16} className="mt-0.5 shrink-0 text-gold/80" />
            <div>
              <p className="text-xs leading-relaxed text-mist/80">
                Не все изображения являются документальными. Например, картина Роберта Кер Портера — художественная
                интерпретация XIX века, а фотографии крепости сделаны в наше время. Подписи помогают отличить
                историческое свидетельство от поздней иллюстрации.
              </p>
              <Link to="/sources" className="link-arrow mt-3">
                Полный список источников и лицензий
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Lightbox
        items={images}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={(index) => setOpenIndex(index)}
      />
      <PageNav current="/gallery" />
    </>
  )
}
