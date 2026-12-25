# Portfolio Overview

This document describes the portfolio site's current visual structure, interactions, and published content. It covers the home page, the complete project archive, and SEO/crawler-facing copy.

## Site Design

- **Overall style:** Dark, developer-focused portfolio with a midnight-blue background, lighter blue-gray surfaces, pale text, and violet-to-blue accents.
- **Layout width:** Main content is centered and constrained to a maximum width of 1,400px. Sections use generous vertical spacing and thin divider borders.
- **Typography:** Poppins, Permanent Marker, Akaya Kanadaka, and Archivo Black are loaded by the application. Headings are bold and large; supporting copy uses muted light text.
- **Color system:** CSS variables define background (`#070b18`), secondary background (`#0b1020`), surface (`#111827`), foreground (`#f8fafc`), secondary text (`#cbd5e1`), muted text (`#94a3b8`), violet primary (`#8b5cf6`), blue secondary (`#3b82f6`), and status colors.
- **Components:** Rounded bordered panels, compact technology labels, icon-led social/contact links, and filled primary actions. Cards have a subtle hover border and shadow effect.
- **Hero visual:** Two-column desktop composition with the text on the left and a portrait on the right, layered over a decorative SVG background and a soft violet glow. The columns stack on narrower screens.
- **Navigation:** Sticky translucent header with a blur effect, Talha wordmark, Home/About/Skills/Projects/Contact links, GitHub and LinkedIn icons, and a “Let's Connect” action. The center navigation links are hidden below the medium breakpoint.
- **Responsive sections:** Skills use a one-column grid on narrow screens and multiple columns on larger screens. Contact switches from stacked columns to a 5/7-column layout at large widths. Project cards are arranged in one, two, or three columns depending on viewport width.

## Home Page Flow

The home page is presented in this order:

1. Sticky navigation
2. Hero banner
3. About Me
4. Skills & Tools
5. Featured Projects
6. Contact form and contact links
7. Footer

### Navigation

- Brand: **Talha**
- Links: **Home**, **About**, **Skills**, **Projects**, **Contact**
- Social links: GitHub profile and LinkedIn profile
- Primary action: **Let's Connect**, which jumps to Contact

### Hero Banner

The hero pairs personal positioning and actions with Talha's portrait.

- Intro heading: **Hi, I'm Talha**
- Headline: **Full-Stack Developer Building AI Products (MERN / Next.js)**
- Supporting copy: “A full-stack developer who loves coding, tech, and building cool stuff. I build clean, modern web applications using TypeScript, React, Next.js, and Express.js.”
- Availability: “I'm Open to freelance projects, collaborations, and full-time opportunities.”
- Actions: **View My Work** (opens the project archive) and **Download CV** (downloads `Talha.pdf`, suggested filename `Talha_FullStack_AI.pdf`)
- Visual assets: `public/bg.svg` and `public/talha.webp`

### About Me

- Eyebrow: **About Me**
- Heading: **Self-taught, learning by shipping.**
- Body: “I’m a self-taught full-stack developer. I’ve spent a year doing freelance work building web applications for international clients alongside senior engineers, and I build products on the MERN stack and Next.js, including HandoutAI, the CompleteMe Assistant, and a clinic WhatsApp booking and queue system. I’m looking for a junior full-stack or AI product engineering role on a team that ships.”

### Skills & Tools

- Heading: **SKILLS & TOOLS**
- Intro: “My primary stack across frontend development, backend logic, and deployment tools.”
- **Frontend:** JavaScript, TypeScript, React, Next.js, Redux, Tailwind CSS, shadcn/ui
- **Backend:** Express.js, Node.js, MongoDB
- **Tools & Infrastructure:** Git, GitHub, Vercel, Docker, Postman, Hostinger
- **AI:** LLM API integration (Mistral API), AI agents with tool-calling, WhatsApp automation and webhooks, bilingual English/Roman Urdu message handling, and idempotent booking flows

### Featured Projects

Section heading: **Featured Projects — Stuff I've Built So Far**

Intro: “Here's a look at some of my recent work. Every project was a fun challenge and a massive learning experience.”

The home page displays three project cards:

#### HandoutAI: AI-Powered Learning SaaS

- Uses Next.js, TypeScript, Node.js, MongoDB, and the Mistral API.
- Converts PDF, DOCX, and TXT handouts into interactive MCQ quizzes with configurable question count and difficulty.
- Includes authentication, credit management, saved quizzes, and progress tracking.
- A demo account is pre-filled on the sign-in page for one-click quiz generation.
- Technology labels: Next.js, TypeScript, MongoDB, Mistral API, Node.js.
- Actions: **Try as guest** and **GitHub**.
- Public demo: [handoutai.online](https://handoutai.online/)

#### Clinic WhatsApp Booking & Live Queue System

- Live system for a gynecology clinic in Dera Ghazi Khan.
- Bilingual English/Roman Urdu WhatsApp AI extracts patient details and answers questions in one turn, with live clinic hours, holidays, and PKT timings injected into every reply.
- One-tap Confirm/Cancel WhatsApp buttons, live queue and wait-time lookup, and a unified walk-in and online token queue.
- Production safeguards include atomic duplicate-proof token counters, idempotent protection against retried webhooks and double-taps, webhook filtering, server-enforced cutoff, shift, and per-phone booking rules, plus a secured staff reception dashboard with priority, skip, and re-queue controls.
- Technology labels: WhatsApp AI, Webhooks, Booking Automation, Live Queue.
- Action: **Clinic Site**. This card links only to the public clinic site; it does not expose a dashboard login or patient details.
- Public site: [drshafqatbatool.vercel.app](https://drshafqatbatool.vercel.app/)

#### E-Commerce Platform

- Described as a full-featured store with product management, cart, payments, and order tracking.
- Also features the **Complete Me Assistant**, an AI shopping agent with tool-calling that searches the live catalog by budget and adds chosen products directly to the cart.
- Technology labels: Next.js, Stripe, Tailwind, MongoDB, Node.js.
- Actions: **Try as guest** and **GitHub**.
- Store: [ecom.talhadev.tech](https://ecom.talhadev.tech/)
- Repository: [TalhaRajput501/completeMe](https://github.com/TalhaRajput501/completeMe)

The home page ends the section with **View All Projects**, which opens the project archive. The stopped Inventory Management demo is not listed.

### Contact

- Eyebrow: **Get In Touch**
- Heading: **Let's Build Something Amazing**
- Intro: “Got a project idea, collaboration, or just want to say hi👋? I’d love to hear from you.”

The contact section uses a two-column desktop layout:

- **Contact links panel:** “Let's Connect” and “Reach out through any platform below or drop a direct message.” It lists email (`muhammadtalha.dev4197@gmail.com`), phone (`+92 319 1748730`), GitHub (`github.com/TalhaRajput501`), LinkedIn (`linkedin.com/in/m-talha-dev`), and an expected response time of **Within 24 hours**.
- **Message form:** Heading **Send a Message**; fields **Your Name**, **Your Email Address**, and **Your Message**. The placeholders are “e.g. John Doe”, “e.g. john@example.com”, and “Tell me about your project or inquiry...”. All fields are required.
- **Form states:** **Send Message**, **Sending Message...**, and **Message Sent Successfully!** The form sends through EmailJS; credentials are intentionally not included in this document.

### Footer

- Copyright: **© 2026 Talha. All rights reserved.**
- Sign-off: **Built with [heart icon] and lots of [coffee icon]**

## Project Archive

Route: `/all-projects`

- Eyebrow: **Complete Portfolio**
- Heading: **All My Creations**
- Intro: “A comprehensive archive of everything I've built—from full-stack web applications and tools to experimental builds.”

The archive contains the same HandoutAI, clinic system, and E-Commerce Platform cards as the home page, plus:

#### WiseBlogs — Full-Stack Blog Platform

- “Built a full-stack blog platform where users can create, edit, and delete posts with rich text and images. It includes secure authentication, image uploads, and a modern responsive UI.”
- Technology labels: React, Express, App Write.
- Actions: **Try as guest** and **GitHub**.
- Demo: [wiseblogs.vercel.app](https://wiseblogs.vercel.app)
- Repository: [TalhaRajput501/BlogWise](https://www.github.com/TalhaRajput501/BlogWise)

The project card component shows an image (or a WhatsApp/live-queue placeholder for the clinic card), title, description, technology labels, and external actions. Its default primary action is **Try as guest**; the clinic card uses **Clinic Site** and has no GitHub action.

## Page Metadata and Discovery

- Browser title: **Muhammad Talha | Full-Stack Developer Building AI Products (MERN / Next.js)**
- Description: “Explore Muhammad Talha's full-stack portfolio: HandoutAI, an AI shopping agent, and a live clinic WhatsApp booking and queue system.”
- Canonical site domain: `https://talhadev.tech`
- Open Graph and Twitter cards use `public/talha-og.webp` and the same AI-product positioning.
- `public/robots.txt` points crawlers to `https://talhadev.tech/sitemap.xml`.
- `public/llms.txt` summarizes the profile, skills, projects, and current role interests for AI crawlers.

## Related Files

- Home page assembly: `src/app/page.tsx`
- Global layout, fonts, and metadata: `src/app/layout.tsx`
- Theme variables: `src/app/globals.css`
- Hero: `components/Banner.tsx`
- About: `components/AboutMe.tsx`
- Skills: `components/Skills.tsx`
- Featured projects: `components/Projects.tsx`
- Shared project card: `components/FeaturedProjectCard.tsx`
- Contact: `components/Contact.tsx`
- Project archive: `src/app/all-projects/page.tsx`
