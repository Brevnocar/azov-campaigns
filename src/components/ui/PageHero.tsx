import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { ImageAsset } from '../../lib/images'
import { SmartImage } from './SmartImage'

type PageHeroProps = {
  index: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  image?: ImageAsset
  imagePosition?: string
  meta?: { label: string; value: string }[]
  children?: ReactNode
  compact?: boolean
  watermark?: string
}

export function PageHero({ index, eyebrow, title, lead, image, imagePosition, meta, children, compact, watermark }: PageHeroProps) {
  const reduce = useReducedMotion()
  return (
    <header className="relative isolate overflow-hidden border-b border-line/70">
      {image ? (
        <div className="absolute inset-0 -z-20">
          <motion.div
            className="h-full w-full"
            initial={reduce ? false : { scale: 1.06, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SmartImage image={image} sizes="100vw" priority className="h-full w-full object-cover" position={imagePosition} />
          </motion.div>
          <div className="absolute inset-0 hero-vignette-soft" />
          <div className="absolute inset-0 bg-graphite/20" />
        </div>
      ) : (
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_110%_at_75%_0%,rgba(198,166,108,0.13),transparent_55%),radial-gradient(90%_90%_at_10%_10%,rgba(203,208,216,0.06),transparent_60%)]" />
      )}

      <div className="pointer-events-none absolute inset-5 -z-10 hidden border border-white/[0.06] md:block" />
      <div className="pointer-events-none absolute right-5 top-5 -z-10 hidden h-10 w-10 border-r border-t border-gold/30 md:block" />
      <div className="pointer-events-none absolute bottom-5 left-5 -z-10 hidden h-10 w-10 border-b border-l border-gold/30 md:block" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-24 -z-10 select-none font-display text-[clamp(8rem,22vw,19rem)] leading-none text-white/[0.035] md:right-10"
      >
        {watermark ?? index}
      </span>

      <div
        className={`container-luxe relative flex flex-col justify-end pb-14 pt-36 sm:pt-40 md:pb-20 ${
          compact ? 'min-h-[58vh]' : 'min-h-[68vh] md:min-h-[76vh]'
        }`}
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <div className="flex items-center gap-4">
            <span className="font-display text-sm text-gold/80">{index}</span>
            <span className="h-px w-10 bg-gold/40" />
            <span className="eyebrow eyebrow-center">{eyebrow}</span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,6.6vw,5.6rem)] leading-[0.98] tracking-[-0.02em] text-[#f0f2f5]">
            {title}
          </h1>

          {lead && (
            <div className="prose-luxe mt-6 max-w-2xl md:mt-7">
              <p className="text-[1.02rem] md:text-[1.08rem]">{lead}</p>
            </div>
          )}

          {meta && meta.length > 0 && (
            <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/10 pt-6">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-dim">{item.label}</dt>
                  <dd className="mt-1.5 font-display text-lg text-silver/90">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {children}
        </motion.div>
      </div>

      {image && (
        <p className="absolute bottom-3 right-5 z-10 hidden max-w-sm text-right text-[10px] leading-relaxed text-white/35 md:block">
          {image.title}. {image.author}, {image.date}
        </p>
      )}
    </header>
  )
}
