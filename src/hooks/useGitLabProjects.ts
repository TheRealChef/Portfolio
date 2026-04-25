import { useState, useEffect } from 'react'
import type { GitLabProject } from '../types'
import { GITLAB_USERNAME } from '../config'

const CACHE_KEY = 'gitlabProjectsCache'
const CACHE_DURATION_MS = 1000 * 60 * 10

export function useGitLabProjects() {
  const [projects, setProjects] = useState<GitLabProject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY)
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as { ts: number; data: GitLabProject[] }
        if (Date.now() - parsed.ts < CACHE_DURATION_MS) {
          setProjects(parsed.data)
          setLoading(false)
          return
        }
      } catch {
        localStorage.removeItem(CACHE_KEY)
      }
    }

    const controller = new AbortController()

    async function fetchProjects() {
      try {
        const url = `https://gitlab.com/api/v4/users/${GITLAB_USERNAME}/projects?visibility=public&per_page=20&order_by=last_activity_at&sort=desc`
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error(`GitLab API error: ${res.status}`)
        const data: GitLabProject[] = await res.json()
        const filtered = data.filter((p) => !p.name.startsWith('.'))
        setProjects(filtered)
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: filtered }))
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Failed to load projects')
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()

    return () => controller.abort()
  }, [])

  return { projects, loading, error }
}
