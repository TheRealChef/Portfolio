export interface GitLabProject {
  id: number
  name: string
  description: string | null
  web_url: string
  star_count: number
  forks_count: number
  last_activity_at: string
  topics: string[]
  visibility: string
  namespace: { name: string; path: string }
  avatar_url: string | null
  default_branch: string | null
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export type Dir = 'mono' | 'quiet'
export type AppTheme = 'dark' | 'light'
export type Lang = 'en' | 'hr'

export interface TweakState {
  dir: Dir
  theme: AppTheme
  lang: Lang
  accent: string
  motion: boolean
  textScale: number
}

export interface ProjectContent {
  challenge: { en: string; hr: string }
  solution: { en: string; hr: string }
  highlights: { en: string[]; hr: string[] }
}
