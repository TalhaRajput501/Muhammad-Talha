'use client'

import { useState, type FormEvent } from 'react'
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  Loader2,
  TimerIcon,
} from 'lucide-react'
import emailjs from '@emailjs/browser'
import Link from 'next/link'

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const sendMail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget

    try {
      const result = await emailjs.sendForm(
        'service_sx3my8a',
        'template_3rtm5xr',
        form,
        'T6SGFppNEeOOoRaOU'
      )

      if (result.text !== 'OK') {
        alert('There might be an error in sending mail, you can call me directly.')
        setLoading(false)
        return
      }

      setSuccess(true)
      form.reset()
      setTimeout(() => setSuccess(false), 5000)
    } catch {
      alert('Failed to send message. Please check your connection or try calling me.')
    } finally {
      setLoading(false)
    }
  }

  const inputClassName =
    'w-full rounded-lg border border-border bg-background-secondary px-4 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <section
      id="contact"
      className="w-full border-t border-border px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto mb-10  max-w-[1300px]  sm:mb-14">
        <p className="mono-label mb-4">Contact</p>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Let&apos;s talk</h2>
        <p className="mt-3 max-w-[55ch] leading-7 text-text-secondary">
          For role inquiries, collaborations, or project conversations, send a note.
        </p>
      </div>

      <div className="mx-auto grid  max-w-[1300px]  grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
            <h3 className="mb-2 text-xl font-semibold text-foreground">
              Let&apos;s Connect
            </h3>

            <p className="mb-5 text-sm text-text-muted">
              Reach out through any platform below or drop a direct message.
            </p>

            <div className="divide-y divide-border border-y border-border">

              {/* mail */}
              <Link
                href="mailto:muhammadtalha.dev4197@gmail.com"
                className="group flex min-h-16 items-center gap-4 py-3 text-text-secondary transition-colors hover:text-primary"
              >
                <div className="shrink-0 text-primary">
                  <Mail className="h-5 w-5" />
                </div>

                <div className="overflow-hidden min-w-0">
                  <div className="font-mono text-[11px] text-text-muted">
                    Email Me
                  </div>

                  <span className="block truncate text-base font-semibold text-foreground sm:text-lg">
                    muhammadtalha.dev4197@gmail.com
                  </span>
                </div>
              </Link>

              {/* call */}
              <Link
                href="tel:+923191748730"
                className="group flex min-h-16 items-center gap-4 py-3 text-text-secondary transition-colors hover:text-primary"
              >
                <div className="shrink-0 text-primary">
                  <Phone className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-text-muted">
                    Call Me
                  </div>

                  <span className="block font-semibold text-sm truncate">
                    +92 319 1748730
                  </span>
                </div>
              </Link>

              {/* github */}
              <Link
                href="https://github.com/TalhaRajput501"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center gap-4 py-3 text-text-secondary transition-colors hover:text-primary"
              >
                <div className="shrink-0 text-primary">
                  <Github className="h-5 w-5" />
                </div>

                <div className="overflow-hidden min-w-0">
                  <div className="font-mono text-[11px] text-text-muted">
                    GitHub Profile
                  </div>

                  <span className="block truncate font-semibold text-sm">
                    github.com/TalhaRajput501
                  </span>
                </div>
              </Link>

              {/* linkedin */}
              <Link
                href="https://www.linkedin.com/in/m-talha-dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center gap-4 py-3 text-text-secondary transition-colors hover:text-primary"
              >
                <div className="shrink-0 text-primary">
                  <Linkedin className="h-5 w-5" />
                </div>

                <div className="overflow-hidden min-w-0">
                  <div className="font-mono text-[11px] text-text-muted">
                    LinkedIn
                  </div>

                  <span className="block truncate font-semibold text-sm">
                    linkedin.com/in/m-talha-dev
                  </span>
                </div>
              </Link>

              {/* response */}
              <div
                className="flex min-h-16 items-center gap-4 py-3 text-text-secondary"
              >
                <div className="shrink-0 text-primary">
                  <TimerIcon className="h-5 w-5" />
                </div>

                <div className="overflow-hidden min-w-0">
                  <div className="font-mono text-[11px] text-text-muted">
                    Expected Response Time
                  </div>

                  <span className="block truncate text-sm font-medium text-foreground">
                    Within 24 hours
                  </span>
                </div>
              </div>

            </div>
        </div>

        <div className="lg:col-span-7">
          <form
            method="POST"
            onSubmit={sendMail}
            id="form"
            className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:gap-6 sm:p-7"
          >
            <div>
              <h3 className="mb-1 text-xl font-semibold text-foreground">
                Send a Message
              </h3>

              <p className="text-sm text-text-muted">
                Fill out the form and I&apos;ll get back to you.
              </p>
            </div>

            <div className="space-y-4">

              <div>
                <label className="mb-2 block font-mono text-[11px] text-text-muted">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. John Doe"
                  className={inputClassName}
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-[11px] text-text-muted">
                  Your Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. john@example.com"
                  className={inputClassName}
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-[11px] text-text-muted">
                  Your Message
                </label>

                <textarea
                  rows={5}
                  name="message"
                  required
                  placeholder="Tell me about your project or inquiry..."
                  className={`${inputClassName} resize-none`}
                />
              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-6 py-3 font-semibold text-background transition-colors hover:bg-primary-hover disabled:opacity-50 sm:w-fit"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending Message...
                </>
              ) : success ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  Message Sent Successfully!
                </>
              ) : (
                <>
                  Send Message
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}