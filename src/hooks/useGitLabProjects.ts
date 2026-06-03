import { useState, useEffect } from 'react'
import type { GitLabProject } from '../types'
import { SITE } from '../config'
import { MOCK_PROJECTS } from '../data'

const CACHE_KEY = 'gitlabProjectsCache'
const CACHE_TTL = 1000 * 60 * 10
const TIMEOUT_MS = 4500

export function useGitLabProjects() {
  const [projects, setProjects] = useState<GitLabProject[]>([])
  const [loading, setLoading] = useState(true)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY)
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as { ts: number; data: GitLabProject[] }
        if (Date.now() - parsed.ts < CACHE_TTL) {
          setProjects(parsed.data)
          setLive(true)
          setLoading(false)
          return
        }
      } catch {
        localStorage.removeItem(CACHE_KEY)
      }
    }

    let done = false
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)

    const url = `https://gitlab.com/api/v4/users/${SITE.gitlabUser}/projects?visibility=public&per_page=20&order_by=last_activity_at&sort=desc`
    fetch(url, { signal: ctrl.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error('bad'))))
      .then((data: GitLabProject[]) => {
        if (done) return
        const filtered = Array.isArray(data) ? data.filter(p => p && p.name && !p.name.startsWith('.')) : []
        if (filtered.length) {
          setProjects(filtered)
          setLive(true)
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: filtered }))
        } else {
          setProjects(MOCK_PROJECTS)
        }
      })
      .catch(() => { if (!done) setProjects(MOCK_PROJECTS) })
      .finally(() => { if (!done) { setLoading(false); clearTimeout(timer) } })

    return () => { done = true; ctrl.abort(); clearTimeout(timer) }
  }, [])

  return { projects, loading, live }
}
