import { useState, useEffect } from 'react'
import type { GitLabProject } from '../types'
import { GITLAB_USERNAME } from '../config'

export function useGitLabProjects() {
  const [projects, setProjects] = useState<GitLabProject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!GITLAB_USERNAME || GITLAB_USERNAME === 'your-gitlab-username') {
      setLoading(false)
      setError('Set your GitLab username in src/config.ts')
      return
    }

    async function fetchProjects() {
      try {
        const url = `https://gitlab.com/api/v4/users/${GITLAB_USERNAME}/projects?visibility=public&per_page=20&order_by=last_activity_at&sort=desc`
        const res = await fetch(url)
        if (!res.ok) throw new Error(`GitLab API error: ${res.status}`)
        const data: GitLabProject[] = await res.json()
        setProjects(data.filter((p) => !p.name.startsWith('.')))
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load projects')
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  return { projects, loading, error }
}
