import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Button from './Button'

export default function Banner() {
  return (
    <section id="home" className="px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:pt-28">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:gap-16">
        <div className="hero-enter max-w-2xl">
          <p className="mono-label mb-5">FULL-STACK AI DEVELOPER — MERN / NEXT.JS</p>
          <h1 className="max-w-[12ch] text-5xl font-extrabold leading-[1.04] text-foreground sm:text-6xl lg:text-7xl">
            Muhammad Talha
          </h1>
          <p className="mt-7 max-w-[62ch] text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            I build and deploy AI products: a learning SaaS, an e-commerce agent with tool calling, and a live WhatsApp booking system running for a real clinic.
          </p>

          <div className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-border bg-surface px-4 py-2 text-sm text-foreground">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-40 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            Open to Junior AI Engineer / AI Intern roles
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button link="/#projects" className="min-h-12">
              View AI Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button link="/Talha.pdf" fill={false} download="Muhammad_Talha_FullStack_AI.pdf" className="min-h-12">
              Download CV
              <Download className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              href="https://github.com/TalhaRajput501"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/m-talha-dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-11 grid w-full max-w-2xl grid-cols-3 gap-2 border-t border-border pt-5 text-left sm:gap-4">
            <div className="min-w-0">
              <span className="block text-2xl font-bold leading-none text-foreground sm:text-3xl">3</span>
              <span className="mt-2 block break-words text-[11px] leading-4 text-text-muted sm:text-sm sm:leading-5">AI products deployed live</span>
            </div>
            <div className="min-w-0">
              <span className="block text-2xl font-bold leading-none text-foreground sm:text-3xl">2</span>
              <span className="mt-2 block break-words text-[11px] leading-4 text-text-muted sm:text-sm sm:leading-5">International freelance clients (US &amp; Australia)</span>
            </div>
            <div className="min-w-0">
              <span className="block text-2xl font-bold leading-none text-foreground sm:text-3xl">1</span>
              <span className="mt-2 block break-words text-[11px] leading-4 text-text-muted sm:text-sm sm:leading-5">Live system running for a real clinic</span>
            </div>
          </div>
        </div>

        <div className="hero-enter-delay mx-auto w-full max-w-[280px] sm:max-w-[360px] lg:ml-auto">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src="/talha.webp"
              alt="Portrait of Muhammad Talha"
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 360px"
              className="object-contain object-top"
            />
          </div>
          <p className="mt-3 text-right font-mono text-xs text-text-muted">FULL-STACK · AI PRODUCTS</p>
        </div>
      </div>
    </section>
  )
}