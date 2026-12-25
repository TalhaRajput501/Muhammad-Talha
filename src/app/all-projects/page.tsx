import { FeaturedProjectCard } from '../../../components/FeaturedProjectCard'

export default function Portfolio() {
  return (
    <main className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto  max-w-[1300px] ">
        <p className="mono-label mb-4">Project archive</p>
        <h1 className="text-4xl font-bold text-foreground sm:text-5xl">All Projects</h1>
        <p className="mt-4 max-w-[60ch] leading-7 text-text-secondary">
          A selection of shipped AI products and full-stack applications.
        </p>

        <div className="mt-10 space-y-5 sm:mt-14">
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

          <FeaturedProjectCard
            title="WiseBlogs — Full-Stack Blog Platform"
            status="FULL-STACK PROJECT"
            description="A full-stack blog platform for creating, editing, and deleting posts with rich text and images."
            bullets={[
              'Includes secure authentication and image uploads.',
              'Responsive interface built with React, Express, and Appwrite.',
            ]}
            technology={['React', 'Express', 'Appwrite']}
            image="/blog.webp"
            imageAlt="WiseBlogs website preview"
            link="https://wiseblogs.vercel.app"
            linkLabel="Visit WiseBlogs"
            gitHubLink="https://www.github.com/TalhaRajput501/BlogWise"
            reverse
          />
        </div>
      </div>
    </main>
  )
}