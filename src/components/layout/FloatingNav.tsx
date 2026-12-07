import { AnimatePresence, m } from 'motion/react'
import type { HenryNavItem } from '@/components/ui/henry'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

interface FloatingNavProps {
  visible: boolean
  items: HenryNavItem[]
  activeKey: string
}

export function FloatingNav({ visible, items, activeKey }: FloatingNavProps) {
  return (
    <AnimatePresence>
      {visible && (
        <m.header
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="editorial-gutter fixed inset-x-0 top-0 z-40 border-b border-[#cbc1b2] bg-[#f1ebe1] font-['Courier_Prime','Courier_New',ui-monospace,monospace] text-[#1f1b16]"
        >
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 text-xs min-[420px]:text-sm sm:gap-4 sm:text-[15px]">
            <a
              href="#me"
              className="whitespace-nowrap font-bold tracking-tight text-[#1f1b16] hover:opacity-80 focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
            >
              <span className="min-[420px]:hidden">Anugrah.</span>
              <span className="hidden min-[420px]:inline">Hi, I&apos;m Anugrah.</span>
            </a>

            <nav aria-label="Section navigation">
              <ul className="flex items-center gap-3 min-[420px]:gap-4 sm:gap-8">
                {items.map((item) => {
                  const isActive = activeKey === item.key

                  return (
                    <li key={item.key}>
                      <a
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className="relative inline-block py-2 text-[#1f1b16] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-[#1f1b16]"
                      >
                        {item.label}
                        <span className="ml-1 hidden text-[0.78em] text-[#4b433a] sm:inline">
                          [{item.key.toUpperCase()}]
                        </span>
                        {isActive && (
                          <m.span
                            layoutId="floating-nav-underline"
                            transition={{ duration: 0.32, ease: EASE_OUT }}
                            className="absolute inset-x-0 bottom-1 h-[1.5px] bg-[#1f1b16]"
                          />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        </m.header>
      )}
    </AnimatePresence>
  )
}
