import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'
import type { ImageAsset } from '../../lib/images'
import { SmartImage } from './SmartImage'

type LightboxProps = {
  items: ImageAsset[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null
  const current = open ? items[index] : null

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight' && index !== null) onNavigate((index + 1) % items.length)
      if (event.key === 'ArrowLeft' && index !== null) onNavigate((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, index, items.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-silver/80 transition hover:border-gold/60 hover:text-gold sm:right-8 sm:top-8"
          >
            <X size={18} />
          </button>

          <button
            onClick={(event) => {
              event.stopPropagation()
              onNavigate((index - 1 + items.length) % items.length)
            }}
            aria-label="Предыдущее изображение"
            className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/30 text-silver/80 transition hover:border-gold/60 hover:text-gold sm:left-6"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={(event) => {
              event.stopPropagation()
              onNavigate((index + 1) % items.length)
            }}
            aria-label="Следующее изображение"
            className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/30 text-silver/80 transition hover:border-gold/60 hover:text-gold sm:right-6"
          >
            <ChevronRight size={20} />
          </button>

          <motion.figure
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.18, ease: 'easeOut' } }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-full w-full max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-h-0 w-full flex-1 items-center justify-center">
              <SmartImage
                image={current}
                sizes="(max-width: 768px) 92vw, 80vw"
                className="max-h-[70vh] w-auto max-w-full object-contain shadow-2xl"
                priority
              />
            </div>
            <figcaption className="mt-5 w-full max-w-3xl text-center">
              <p className="font-display text-xl leading-snug text-[#eef0f3] sm:text-2xl">{current.title}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-mist">
                {[current.author, current.date, current.license].filter(Boolean).join(' · ')}
              </p>
              {current.note && <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-mist/80">{current.note}</p>}
              <a
                href={current.page}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold/90 transition hover:text-gold-soft"
              >
                Wikimedia Commons <ExternalLink size={12} />
              </a>
              <p className="mt-4 text-[11px] text-dim">
                {index + 1} / {items.length}
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
