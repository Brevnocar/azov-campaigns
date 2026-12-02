import type { CSSProperties } from 'react'
import type { ImageAsset } from '../../lib/images'

type SmartImageProps = {
  image: ImageAsset
  sizes?: string
  className?: string
  style?: CSSProperties
  priority?: boolean
  position?: string
}

export function SmartImage({ image, sizes = '100vw', className, style, priority = false, position }: SmartImageProps) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={{ objectPosition: position, ...style }}
    />
  )
}
