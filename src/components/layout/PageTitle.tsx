import { cn } from '@/lib/utils'
import type { HTMLAttributes, ReactNode } from 'react'

export interface PageTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode
}

export function PageTitle({ className, children, ...props }: PageTitleProps) {
  return (
    <h1
      className={cn('font-display text-3xl font-medium tracking-tight text-pretty text-foreground xs:text-4xl', className)}
      {...props}
    >
      {children}
    </h1>
  )
}
