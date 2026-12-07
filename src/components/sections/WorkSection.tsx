import { ArrowUpRight } from 'lucide-react'
import { m } from 'motion/react'
import { PROJECTS } from '@/data/portfolio'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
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
            Selected Work
          </p>
          <h2
            id="work-heading"
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1f1b16] leading-[1.14]"
          >
            Projects &amp;{' '}
            <span className="relative isolate inline-block">
              <span
                aria-hidden
                className="absolute -inset-x-1 bottom-1 top-[0.55em] -z-10 bg-[#ffae21]/45"
              />
              AI systems.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4b433a]">
            Practical machine learning, hybrid RAG pipelines, and full-stack
            applications engineered for measurable performance.
          </p>
        </m.div>

        <div className="mt-12 space-y-8">
          {PROJECTS.map((project, idx) => (
            <m.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: EASE_OUT,
              }}
              className="group relative min-w-0 rounded-[3px] border border-[#1f1b16]/15 bg-[#faf6ee] p-5 sm:p-8 shadow-[0_12px_28px_-22px_rgba(60,40,20,0.4)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#cbc1b2]/70 pb-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold tracking-[0.08em] text-[#a27b54]">
                      [{project.index}]
                    </span>
                    <span
                      className={`inline-flex items-center gap-2 rounded-[2px] px-2.5 py-0.5 text-xs text-[#1f1b16] ${project.badgeStyle.chip}`}
                    >
                      <span
                        aria-hidden
                        className={`h-1.5 w-1.5 rounded-full ${project.badgeStyle.dot}`}
                      />
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1f1b16] leading-snug">
                    {project.title}
                  </h3>
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#1f1b16]/25 bg-[#f1ebe1] px-3.5 py-2 text-xs font-bold text-[#1f1b16] transition-colors hover:bg-[#1f1b16] hover:text-[#f1ebe1] focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>

              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#4b433a]">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4b433a]">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="relative pl-5">
                    <span
                      aria-hidden
                      className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full border border-[#1f1b16] bg-[#1f1b16]"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[2px] border border-[#cbc1b2] bg-[#f1ebe1] px-2.5 py-1 text-xs text-[#1f1b16]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
