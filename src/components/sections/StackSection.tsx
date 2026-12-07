import { m } from 'motion/react'
import { SKILL_GROUPS } from '@/data/portfolio'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="editorial-gutter relative z-10 scroll-mt-16 border-t border-[#cbc1b2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.08em] text-[#a27b54]">
            Technical Stack
          </p>
          <h2
            id="stack-heading"
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1f1b16] leading-[1.14]"
          >
            Tools, models &amp; frameworks.
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4b433a]">
            Core technologies across Generative AI, deep learning, backend
            APIs, and frontend interfaces.
          </p>
        </m.div>

        <div className="mt-12 divide-y divide-[#cbc1b2] border-y border-[#cbc1b2]">
          {SKILL_GROUPS.map((group, idx) => (
            <m.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.05,
                ease: EASE_OUT,
              }}
              className="grid gap-4 py-6 sm:grid-cols-[260px_1fr] sm:items-start sm:gap-8"
            >
              <div className="flex items-center gap-2.5 pt-1">
                <span
                  aria-hidden
                  className={`h-2 w-2 flex-none rounded-full ${group.accent}`}
                />
                <h3 className="text-sm font-bold text-[#1f1b16]">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-[2px] border border-[#1f1b16]/15 bg-[#faf6ee] px-3 py-1.5 text-xs sm:text-sm text-[#1f1b16] transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}
