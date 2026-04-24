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

export interface ExperienceItem {
  title: string
  company: string
  period: string
  description: string[]
  tech: string[]
}
