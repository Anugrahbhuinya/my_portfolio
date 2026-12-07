import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { m } from 'motion/react'
import { PROFILE } from '@/data/portfolio'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="editorial-gutter relative z-10 scroll-mt-16 border-t border-[#cbc1b2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="rounded-[3px] border border-[#1f1b16]/15 bg-[#faf6ee] p-7 sm:p-10 lg:p-12 shadow-[0_12px_28px_-22px_rgba(60,40,20,0.4)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cbc1b2]/70 pb-5">
            <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-[#a27b54]">
              Get In Touch
            </p>
            <p className="flex items-center gap-2.5 text-xs sm:text-sm text-[#4b433a]">
              <span
                aria-hidden
                className="inline-block h-2 w-2 rounded-full bg-[#5a9a4e]"
              />
              {PROFILE.availability}
            </p>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="min-w-0">
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1f1b16] leading-[1.14]"
              >
                Let&apos;s build something intelligent.
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#4b433a]">
                Available for AI/ML engineering internships, Generative AI
                projects, and full-stack product collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#1f1b16] px-6 py-3.5 text-sm font-bold text-[#f1ebe1] shadow-[0_1px_0_rgba(0,0,0,0.25)] transition-colors hover:bg-[#2e2821] focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  Send Email
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[#1f1b16]/25 bg-[#f1ebe1] px-5 py-3.5 text-sm font-bold text-[#1f1b16] transition-colors hover:bg-[#efdfbf] focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#5a9a4e]" aria-hidden />
                      Email Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            <dl className="min-w-0 space-y-4 border-t border-[#cbc1b2]/70 pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="text-xs uppercase tracking-[0.08em] text-[#a27b54]">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all font-bold text-[#1f1b16] underline decoration-[#cbc1b2] underline-offset-4 hover:decoration-[#1f1b16] focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16] sm:break-normal"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-[0.08em] text-[#a27b54]">
                  GitHub
                </dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#1f1b16] underline decoration-[#cbc1b2] underline-offset-4 hover:decoration-[#1f1b16] focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
                  >
                    {PROFILE.githubHandle}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-3 pt-1 text-[#4b433a]">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 hover:text-[#1f1b16] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#a27b54]" aria-hidden />
                  <span>{PROFILE.phone}</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#a27b54]" aria-hidden />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </dl>
          </div>
        </m.div>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#cbc1b2] pt-6 text-xs text-[#4b433a]">
          <p>
            {PROFILE.name} · {PROFILE.location}
          </p>
          <a
            href="#me"
            className="inline-flex items-center gap-1.5 font-bold text-[#1f1b16] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
          >
            Back to Top [M]
            <ArrowUp className="h-3.5 w-3.5" aria-hidden />
          </a>
        </footer>
      </div>
    </section>
  )
}
