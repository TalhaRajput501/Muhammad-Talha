import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Github, MessageCircleMore } from 'lucide-react'

type FeaturedProjectCardProps = {
  title: string
  description: string
  bullets: string[]
  image?: string
  imageAlt?: string
  imageNote?: string
  link: string
  linkLabel: string
  gitHubLink?: string
  technology: string[]
  status: string
  reverse?: boolean
}

export function FeaturedProjectCard({
  title,
  description,
  bullets,
  image,
  imageAlt,
  imageNote,
  link,
  linkLabel,
  gitHubLink,
  technology,
  status,
  reverse = false,
}: FeaturedProjectCardProps) {
  return (
    <article className="group grid overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 hover:-translate-y-0.5 hover:border-primary motion-reduce:transform-none lg:grid-cols-2">
      <div className={`relative flex min-h-64 flex-col justify-center overflow-hidden bg-background-secondary p-4 sm:p-6 ${reverse ? 'lg:order-2' : ''}`}>
        {image ? (
          <div className="relative aspect-video overflow-hidden rounded-lg border border-border">
            <Image
              src={image}
              alt={imageAlt ?? `${title} product screenshot`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
            />
          </div>
        ) : (
          <div className="flex aspect-video flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-primary/40 bg-background px-5 text-center">
            <MessageCircleMore className="h-8 w-8 text-primary" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs text-primary">SCREENSHOT PLACEHOLDER</p>
              <p className="mt-2 text-sm text-text-secondary">Clinic public-site image pending</p>
            </div>
          </div>
        )}
        {imageNote && <p className="mt-3 font-mono text-[11px] leading-5 text-text-muted">{imageNote}</p>}
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="mono-label mb-4 inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          {status}
        </p>
        <h3 className="text-2xl font-bold leading-tight text-foreground sm:text-[28px]">{title}</h3>
        <p className="mt-4 max-w-[58ch] text-sm leading-6 text-text-secondary sm:text-base sm:leading-7">{description}</p>

        <ul className="mt-4 space-y-2.5 text-sm leading-6 text-text-secondary">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
          {technology.map((tech) => (
            <li key={tech} className="rounded border border-border px-2.5 py-1 font-mono text-[11px] text-text-muted">{tech}</li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
          <Link href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            {linkLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {gitHubLink && (
            <Link href={gitHubLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-text-secondary underline-offset-4 hover:text-primary hover:underline">
              GitHub
              <Github className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}