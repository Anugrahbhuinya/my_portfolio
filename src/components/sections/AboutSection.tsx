import { m } from 'motion/react'
import { EDUCATION, EXPERIENCES, PROFILE } from '@/data/portfolio'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="editorial-gutter relative z-10 scroll-mt-16 border-t border-[#cbc1b2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-[#a27b54]">
            About &amp; Experience
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1f1b16] leading-[1.14]"
          >
            Engineering foundations.
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-[1.9] text-[#4b433a]">
            {PROFILE.summary}
          </p>
        </m.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Experience card */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="min-w-0 rounded-[3px] border border-[#1f1b16]/15 bg-[#faf6ee] p-5 sm:p-8 shadow-[0_12px_28px_-22px_rgba(60,40,20,0.4)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#cbc1b2]/70 pb-4">
              <span className="text-xs uppercase tracking-[0.08em] text-[#a27b54]">
                Experience
              </span>
              <span className="inline-flex items-center gap-2 rounded-[2px] bg-[#efdfbf] px-2.5 py-0.5 text-xs text-[#1f1b16]">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-[#c99a45]"
                />
                Internship
              </span>
            </div>

            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="mt-6">
                <div className="relative pl-5 before:absolute before:bottom-2 before:left-[3px] before:top-2 before:w-px before:bg-[#cbc1b2]">
                  <p className="relative font-bold text-lg text-[#1f1b16] before:absolute before:-left-5 before:top-[0.45em] before:h-[7px] before:w-[7px] before:rounded-full before:border before:border-[#1f1b16] before:bg-[#1f1b16]">
                    {exp.role}
                  </p>
                  <p className="relative mt-1 text-sm text-[#4b433a] before:absolute before:-left-5 before:top-[0.45em] before:h-[7px] before:w-[7px] before:rounded-full before:border before:border-[#1f1b16] before:bg-[#faf6ee]">
                    {exp.company} · {exp.domain} ({exp.mode})
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.06em] text-[#a27b54]">
                    {exp.period}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#4b433a]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="relative pl-5">
                      <span
                        aria-hidden
                        className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-[#4b433a]/60"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </m.div>

          {/* Education card */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
            className="min-w-0 rounded-[3px] border border-[#1f1b16]/15 bg-[#faf6ee] p-5 sm:p-8 shadow-[0_12px_28px_-22px_rgba(60,40,20,0.4)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#cbc1b2]/70 pb-4">
              <span className="text-xs uppercase tracking-[0.08em] text-[#a27b54]">
                Education
              </span>
              <span className="inline-flex items-center gap-2 rounded-[2px] bg-[#d6dcdf] px-2.5 py-0.5 text-xs text-[#1f1b16]">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-[#6f7d86]"
                />
                CGPA {EDUCATION.cgpa}
              </span>
            </div>

            <div className="mt-6">
              <div className="relative pl-5 before:absolute before:bottom-2 before:left-[3px] before:top-2 before:w-px before:bg-[#cbc1b2]">
                <p className="relative font-bold text-lg text-[#1f1b16] before:absolute before:-left-5 before:top-[0.45em] before:h-[7px] before:w-[7px] before:rounded-full before:border before:border-[#1f1b16] before:bg-[#1f1b16]">
                  {EDUCATION.degree}
                </p>
                <p className="relative mt-1 text-sm text-[#4b433a] before:absolute before:-left-5 before:top-[0.45em] before:h-[7px] before:w-[7px] before:rounded-full before:border before:border-[#1f1b16] before:bg-[#faf6ee]">
                  {EDUCATION.institution} · {EDUCATION.location}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.06em] text-[#a27b54]">
                  {EDUCATION.period}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.08em] text-[#a27b54]">
                  Relevant Coursework
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-[2px] border border-[#cbc1b2] bg-[#f1ebe1] px-2.5 py-1 text-xs text-[#1f1b16]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
