//  GitHub API response types 

export interface GithubUser {
  login: string
  name: string | null
  avatar_url: string
  bio: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
  html_url: string
}

export interface GithubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  watchers_count: number
  language: string | null
  updated_at: string
  created_at: string
  topics: string[]
  visibility: 'public' | 'private'
  fork: boolean
  open_issues_count: number
}

export interface GithubEvent {
  id: string
  type: string
  created_at: string
  repo: { name: string }
  payload: Record<string, unknown>
}

//  Derived / UI state types 
export interface LanguageStat {
  language: string
  count: number
  percentage: number
}

export interface ActivityEntry {
  date: string        // "YYYY-MM-DD"
  count: number
}

export interface RepoSortOption {
  label: string
  value: 'stars' | 'forks' | 'updated' | 'created'
}

// Redux state shape 

export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed'

export interface GithubState {
  username: string
  user: GithubUser | null
  repos: GithubRepo[]
  events: GithubEvent[]
  userStatus: LoadingState
  reposStatus: LoadingState
  eventsStatus: LoadingState
  error: string | null
}

// Filter types (URL-driven via React Router)

export interface RepoFilters {
  sort: RepoSortOption['value']
  language: string   
  search: string
}
