import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

type ButtonProps = Omit<ComponentProps<typeof Link>, 'href' | 'className'> & {
  children: ReactNode
  link: string
  fill?: boolean
  className?: string
}

export default function Button({ children, link, fill = true, className = '', ...props }: ButtonProps) {
  return (
    <Link
      href={link}
      className={`${fill ? 'border border-primary bg-primary text-background hover:bg-primary-hover' : 'border border-border bg-transparent text-foreground hover:border-primary hover:text-primary'} inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-offset-4 sm:w-fit ${className}`}
      {...props}
    >
      {children}
    </Link>
  )
}
