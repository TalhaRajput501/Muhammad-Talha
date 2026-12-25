import { FeaturedProjectCard } from '../../../components/FeaturedProjectCard';


export default function Portfolio() {
  return (

    <main className='py-20 pt-12 px-6 mx-auto'>

      <div className="text-center  mx-auto mb-16">
        <div className="text-primary text-sm font-bold tracking-wider uppercase mb-2">
          Complete Portfolio
        </div>

        <h2 className="text-4xl font-extrabold text-foreground leading-tight">
          All My  <span className="text-transparent bg-clip-text bg-primary">Creations</span>
        </h2>
        <p className="text-lg text-text-secondary max-w-xl leading-relaxed text-center w-full mx-auto">
          A comprehensive archive of everything I&apos;ve built—from full-stack web applications and tools to experimental builds.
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
          technology={['Next.js', 'Stripe', 'Tailwind', 'MongoDB']}
          // link="https://complete-me-beta.vercel.app/"
          link="https://ecom.talhadev.tech/"
          gitHubLink="#"
        />

        {/* WiseBlogs */}
        <FeaturedProjectCard
          title="WiseBlogs — Full-Stack Blog Platform"
          description="Built a full-stack blog platform where users can create, edit, and delete posts with rich text and images. It includes secure authentication, image uploads, and a modern responsive UI."
          image="/blog.webp"
          technology={['React', 'Express', 'App Write']}
          link="https://wiseblogs.vercel.app"
          gitHubLink="https://www.github.com/TalhaRajput501/BlogWise"
        />

      </div>

    </main>
  );
}