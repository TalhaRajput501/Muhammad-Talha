import { FeaturedProjectCard } from './FeaturedProjectCard';
import { Grid } from 'lucide-react';
import Button from './Button';

function Projects() {


  return (
    <section id="projects" className="py-20 px-6 mx-auto border-t border-border/50">
      <div className="text-center max-w-2xl mx-auto mb-9">
        <div className="text-primary text-sm font-bold tracking-wider uppercase mb-2">
          Featured Projects
        </div>
        <h2 className="text-4xl font-extrabold text-foreground leading-tight">
          Stuff I&apos;ve  <span className="text-transparent bg-clip-text bg-primary">Built So Far</span>
        </h2>
        <p className="text-text-secondary leading-relaxed text-foreground">
          Here&apos;s a look at some of my recent work. Every project was a fun challenge and a massive learning experience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* HandoutAI */}
        <FeaturedProjectCard
          mainTitle="Featured Project"
          title="HandoutAI: AI-Powered Learning SaaS"
          description={<>Next.js, TypeScript, Node.js, MongoDB, and Mistral API. Converts PDF, DOCX, and TXT handouts into interactive MCQ quizzes with configurable question count and difficulty. Includes authentication, credit management, saved quizzes, and progress tracking; a demo account is pre-filled on the sign-in page for one-click quiz generation.</>}
          image="/handout.png"
          technology={['Next.js', 'TypeScript', 'MongoDB', 'Mistral API', 'Node.js']}
          // link="https://handoutai.vercel.app/"
          link="https://handoutai.online/"
          gitHubLink="https://github.com/TalhaRajput501"
        />

        <FeaturedProjectCard
          mainTitle="Featured Project"
          title="Clinic WhatsApp Booking & Live Queue System"
          description={<ul className="list-disc pl-4 space-y-2"><li>Live system for a gynecology clinic in Dera Ghazi Khan. Bilingual English/Roman Urdu WhatsApp AI extracts patient details and answers questions in one turn, with live clinic hours, holidays, and PKT timings injected into every reply.</li><li>One-tap Confirm/Cancel WhatsApp buttons, live queue and wait-time lookup, and a unified walk-in and online token queue.</li><li>Production safeguards include atomic duplicate-proof token counters, idempotent protection against retried webhooks and double-taps, webhook filtering, server-enforced cutoff, shift, and per-phone booking rules, plus a secured staff reception dashboard with priority, skip, and re-queue controls.</li></ul>}
          technology={['WhatsApp AI', 'Webhooks', 'Booking Automation', 'Live Queue']}
          link="https://drshafqatbatool.vercel.app/"
          linkLabel="Clinic Site"
        />

        {/* E-Commerce Platform */}
        <FeaturedProjectCard
          title="E-Commerce Platform"
          description={<><p>Full-featured e-commerce platform with product management, cart, payments, and order tracking.</p><p className="mt-3">Built the Complete Me Assistant, an AI shopping agent with tool-calling that searches the live catalog by budget and adds chosen products directly to the cart.</p></>}
          image="./ecom.png"
          technology={['Next.js', 'Stripe', 'Tailwind', 'MongoDB', 'Node.js', ]}
          // link="https://complete-me-beta.vercel.app/"
          link="https://ecom.talhadev.tech/"
          gitHubLink="https://github.com/TalhaRajput501/completeMe"
        />

      </div>

      <div className="mt-12 text-center">
        <Button
          link="/all-projects"
          className="inline-flex items-center gap-2 px-6 py-3 bg-surface border border-border text-foreground font-medium rounded-lg hover:bg-surface-hover hover:border-border-hover transition-colors"
        >
          View All Projects
          <Grid className="w-4 h-4" />
        </Button>
      </div>
    </section>

  )
}

export default Projects
