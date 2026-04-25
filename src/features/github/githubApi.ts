import type { GithubUser, GithubRepo, GithubEvent } from '@/types/github.types'

const BASE_URL = 'https://api.github.com'

// Optional: set VITE_GITHUB_TOKEN in .env to raise rate limit from 60 → 5000 req/hr
const headers: HeadersInit = {
  Accept: 'application/vnd.github+json',
  ...(import.meta.env.VITE_GITHUB_TOKEN
    ? { Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}` }
    : {}),
}

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { headers })

  if (!res.ok) {
    if (res.status === 404) throw new Error('User not found')
    if (res.status === 403) throw new Error('GitHub API rate limit exceeded. Add a VITE_GITHUB_TOKEN to .env to fix this.')
    throw new Error(`GitHub API error: ${res.status}`)
  }

  return res.json() as Promise<T>
}

export const githubApi = {
  getUser: (username: string) =>
    apiFetch<GithubUser>(`/users/${username}`),

  getRepos: (username: string) =>
    apiFetch<GithubRepo[]>(`/users/${username}/repos?per_page=100&sort=updated`),

  getEvents: (username: string) =>
    apiFetch<GithubEvent[]>(`/users/${username}/events/public?per_page=100`),
}
