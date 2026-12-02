import { Maximize2 } from 'lucide-react'
import type { ImageAsset } from '../../lib/images'
import { cn } from '../../lib/cn'
import { SmartImage } from './SmartImage'

type FigureProps = {
  image: ImageAsset
  ratio?: string
  className?: string
  sizes?: string
  onOpen?: () => void
  caption?: 'full' | 'short' | 'none'
  priority?: boolean
  position?: string
  frame?: boolean
}

export function Figure({
  image,
  ratio = 'aspect-[4/3]',
  className,
  sizes = '(max-width: 768px) 100vw, 50vw',
  onOpen,
  caption = 'short',
  priority,
  position,
  frame = true,
}: FigureProps) {
  const content = (
    <div className={cn('relative overflow-hidden bg-panel', ratio, frame && 'border border-line/80')}>
      <SmartImage
        image={image}
        sizes={sizes}
        priority={priority}
        position={position}
        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-80" />
      {frame && <span className="pointer-events-none absolute inset-2 border border-white/10" />}
      {onOpen && (
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-white/20 bg-ink/55 text-silver/80 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 size={14} />
        </span>
      )}
    </div>
  )

  return (
    <figure className={cn('group', className)}>
      {onOpen ? (
        <button type="button" onClick={onOpen} className="block w-full text-left" aria-label={`Открыть изображение: ${image.title}`}>
          {content}
        </button>
      ) : (
        content
      )}
      {caption !== 'none' && (
        <figcaption className="mt-3 flex flex-col gap-1">
          <span className="font-display text-[1.02rem] leading-snug text-silver/90">{image.title}</span>
          <span className="text-[10px] uppercase leading-relaxed tracking-[0.16em] text-dim">
            {[image.author, image.date].filter(Boolean).join(' · ')}
            {caption === 'full' && image.license ? ` · ${image.license}` : ''}
          </span>
          {caption === 'full' && image.note && <span className="mt-1 text-xs leading-relaxed text-mist/75">{image.note}</span>}
        </figcaption>
      )}
    </figure>
  )
}
