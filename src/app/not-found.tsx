import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col justify-center px-5 sm:px-8">
      <div className="mx-auto w-full  max-w-[1300px] ">
        <p className="mono-label mb-4">404 · Page not found</p>
        <h1 className="max-w-[14ch] text-4xl font-bold text-foreground sm:text-5xl">This page isn&apos;t here.</h1>
        <p className="mt-4 max-w-[50ch] leading-7 text-text-secondary">The address may be outdated, or the page may have moved.</p>
        <Link className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary bg-primary px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-primary-hover" href="/">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>
      </div>
    </main>
  )
}
