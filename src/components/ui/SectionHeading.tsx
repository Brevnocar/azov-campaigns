import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  text?: ReactNode
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

export function SectionHeading({ eyebrow, title, text, align = 'left', className, titleClassName }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && <span className={cn('eyebrow', centered && 'eyebrow-center justify-center')}>{eyebrow}</span>}
      <h2
        className={cn(
          'mt-5 font-display text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.02] tracking-[-0.015em] text-[#eef0f3]',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {text && <div className="prose-luxe mt-6">{text}</div>}
    </div>
  )
}
