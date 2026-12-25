import { FeaturedProjectCard } from './FeaturedProjectCard';
import Link from 'next/link'

function Projects() {
  return (
    <section id="projects" className="border-t border-border px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto  max-w-[1300px] ">
        <p className="mono-label mb-4">Selected AI work</p>
        <div className="mb-10 grid gap-5 sm:mb-14 sm:grid-cols-[0.8fr_1.2fr] sm:items-end">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">AI products, in production</h2>
          <p className="max-w-[58ch] leading-7 text-text-secondary">Three working systems, from learning workflows to shopping assistance and clinic operations.</p>
        </div>

        <div className="space-y-5">
          <FeaturedProjectCard
            title="Clinic WhatsApp Booking & Live Queue"
            status="LIVE SYSTEM"
            description="A live booking and queue system for a gynecology clinic in Dera Ghazi Khan."
            bullets={[
              'Bilingual English/Roman Urdu AI extracts patient details and answers questions in one turn; clinic hours, holidays, and PKT timings are injected into every reply.',
              'One-tap Confirm/Cancel buttons, live queue and wait-time lookup, and a unified walk-in and online token queue.',
              'Atomic duplicate-proof token counters, idempotent booking protection, webhook filtering, server-enforced rules, and a secured staff reception dashboard.',
            ]}
            technology={['WhatsApp AI', 'Webhooks', 'Booking automation', 'Live queue']}
            image="/clinic-dashboard.png"
            imageAlt="Receptionist dashboard showing live queue and patient details"
            link="https://drshafqatbatool.vercel.app/"
            linkLabel="Clinic Site"
          />

          <FeaturedProjectCard
            title="HandoutAI"
            status="LIVE DEMO"
            description="An AI-powered learning SaaS that turns course handouts into configurable MCQ practice quizzes."
            bullets={[
              'Mistral API generation from PDF, DOCX, and TXT with configurable question count and difficulty.',
              'Authentication, credit management, saved quizzes, and progress tracking.',
              'Demo account pre-filled on the sign-in page for one-click quiz generation.',
            ]}
            technology={['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Mistral API']}
            image="/handout.webp"
            imageAlt="HandoutAI quiz review screen"
            link="https://handoutai.online/"
            linkLabel="Try HandoutAI"
            gitHubLink="https://github.com/TalhaRajput501"
            reverse
          />

          <FeaturedProjectCard
            title="CompleteMe AI Shopping Agent"
            status="LIVE DEMO"
            description="An AI shopping assistant inside a full-featured e-commerce platform."
            bullets={[
              'Tool-calling assistant searches the live product catalog by budget and adds chosen products directly to the cart.',
              'Store includes product management, cart, payments, and order tracking.',
            ]}
            technology={['Next.js', 'TypeScript', 'Stripe', 'MongoDB', 'Tool calling']}
            image="/ecom.webp"
            imageAlt="CompleteMe storefront category page"
            imageNote="Storefront preview; a chat-open assistant screenshot is still needed."
            link="https://ecom.talhadev.tech/"
            linkLabel="Visit Store"
            gitHubLink="https://github.com/TalhaRajput501/completeMe"
          />
        </div>

        <div className="mt-9">
          <Link href="/all-projects" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline">
            View all projects <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Projects
