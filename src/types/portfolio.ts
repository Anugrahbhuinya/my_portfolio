export interface ExperienceItem {
  company: string
  role: string
  domain: string
  mode: string
  period: string
  highlights: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  period: string
  cgpa: string
  coursework: string[]
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  category: string
  summary: string
  highlights: string[]
  stack: string[]
  githubUrl: string
  badgeStyle: {
    chip: string
    dot: string
  }
}

export interface SkillGroup {
  category: string
  items: string[]
  accent: string
}
