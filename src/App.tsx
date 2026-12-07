import { useEffect, useMemo, useState } from 'react'
import { LazyMotion, MotionConfig, domMax } from 'motion/react'
import Henry, { MarkerHighlight } from '@/components/ui/henry'
import type { HenryAvatar, HenryNavItem } from '@/components/ui/henry'
import { FloatingNav } from '@/components/layout/FloatingNav'
import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { StackSection } from '@/components/sections/StackSection'
import { WorkSection } from '@/components/sections/WorkSection'
import { PROFILE } from '@/data/portfolio'

const BASE_NAV: Omit<HenryNavItem, 'current'>[] = [
  { label: 'Me', key: 'm', href: '#me' },
  { label: 'Work', key: 'w', href: '#work' },
  { label: 'Stack', key: 's', href: '#stack' },
  { label: 'Contact', key: 'c', href: '#contact' },
]

const AVATARS: HenryAvatar[] = [
  { src: '/images/henry-avatar-1.webp', alt: '' },
  { src: '/images/henry-avatar-2.webp', alt: '' },
  { src: '/images/henry-avatar-3.webp', alt: '' },
]

const SECTION_TO_KEY: Record<string, string> = {
  me: 'm',
  about: 'm',
  work: 'w',
  stack: 's',
  contact: 'c',
}

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, '')
  if (!id) return

  const target = document.getElementById(id)
  if (!target) return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, '', `#${id}`)
  }
}

export function App() {
  const [activeKey, setActiveKey] = useState('m')
  const [showFloatingNav, setShowFloatingNav] = useState(false)

  const navItems = useMemo<HenryNavItem[]>(
    () => BASE_NAV.map((item) => ({ ...item, current: item.key === activeKey })),
    [activeKey]
  )

  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const id = href.slice(1)
      if (document.getElementById(id)) {
        event.preventDefault()
        setActiveKey(SECTION_TO_KEY[id] ?? 'm')
        scrollToHash(href)
      }
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  useEffect(() => {
    const sectionIds = ['me', 'about', 'work', 'stack', 'contact']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const updateFromScroll = () => {
      const hero = document.getElementById('me')
      if (hero) {
        setShowFloatingNav(window.scrollY > hero.offsetHeight * 0.72)
      }

      const activationY = 140
      let nextKey = 'm'
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= activationY) {
          nextKey = SECTION_TO_KEY[el.id] ?? 'm'
        }
      }

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24
      const contactEl = document.getElementById('contact')
      if (
        atBottom &&
        contactEl &&
        contactEl.getBoundingClientRect().top < window.innerHeight * 0.75
      ) {
        nextKey = 'c'
      }

      setActiveKey(nextKey)
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <a
          href="#me"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#1f1b16] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#f1ebe1]"
        >
          Skip to main content
        </a>

        <FloatingNav
          visible={showFloatingNav}
          items={navItems}
          activeKey={activeKey}
        />

        <main>
          <Henry
            greeting="Hi, I'm Anugrah."
            label="WHO AM I"
            headline={
              <>
                I engineer
                <br />
                <MarkerHighlight>intelligent AI systems</MarkerHighlight>
                <br />
                and Generative AI
                <br />
                experiences.
              </>
            }
            description="I'm Anugrah, an AI Engineer focused on building intelligent applications using Machine Learning, Generative AI, and Large Language Models. I work with Python, TensorFlow, Scikit-learn, LangChain, Hugging Face, and vector databases to develop AI-powered solutions, including RAG pipelines and LLM-based applications. I also leverage React, TypeScript, FastAPI, and databases to build and integrate end-to-end AI products."
            primaryAction={{ label: 'Explore My Work', href: '#work' }}
            secondaryAction={{ label: 'More About Me', href: '#about' }}
            status={PROFILE.availability}
            nav={navItems}
            avatars={AVATARS}
            sketch={{ src: '/images/henry-sketch.webm', width: 1280, height: 720 }}
            stamp={{ src: '/images/anugrah-stamp.svg', width: 768, height: 512 }}
          />

          <div className="editorial-paper">
            <AboutSection />
            <WorkSection />
            <StackSection />
            <ContactSection />
          </div>
        </main>
      </LazyMotion>
    </MotionConfig>
  )
}

export default App
