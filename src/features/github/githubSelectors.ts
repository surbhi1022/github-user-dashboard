import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'
import type { LanguageStat, ActivityEntry, RepoFilters } from '@/types/github.types'
import { format, subDays, parseISO } from 'date-fns'

// ─── Base selectors ───────────────────────────────────────────────────────────

export const selectUser = (state: RootState) => state.github.user
export const selectRepos = (state: RootState) => state.github.repos
export const selectEvents = (state: RootState) => state.github.events
export const selectUserStatus = (state: RootState) => state.github.userStatus
export const selectReposStatus = (state: RootState) => state.github.reposStatus
export const selectError = (state: RootState) => state.github.error
export const selectEventsStatus = (state: RootState) => state.github.eventsStatus

// ─── Derived selectors (memoized) ─────────────────────────────────────────────

// Language breakdown across all repos
export const selectLanguageStats = createSelector(
  selectRepos,
  (repos): LanguageStat[] => {
    const counts = repos.reduce<Record<string, number>>((acc, repo) => {
      const lang = repo.language ?? 'Unknown'
      acc[lang] = (acc[lang] ?? 0) + 1
      return acc
    }, {})

    const total = repos.length || 1

    return Object.entries(counts)
      .map(([language, count]) => ({
        language,
        count,
        percentage: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8) // Top 8 languages
  }
)

// Stars per repo (top 10, sorted desc)
export const selectTopReposByStars = createSelector(
  selectRepos,
  (repos) =>
    [...repos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 10)
)

// Commit activity over last 30 days derived from events
export const selectActivityLast30Days = createSelector(
  selectEvents,
  (events): ActivityEntry[] => {
    const today = new Date()
    const days: ActivityEntry[] = Array.from({ length: 30 }, (_, i) => ({
      date: format(subDays(today, 29 - i), 'yyyy-MM-dd'),
      count: 0,
    }))

    const dateMap = new Map(days.map((d) => [d.date, d]))

    events
      .filter((e) => e.type === 'PushEvent')
      .forEach((e) => {
        const date = format(parseISO(e.created_at), 'yyyy-MM-dd')
        const entry = dateMap.get(date)
        if (entry) entry.count += 1
      })

    return days
  }
)

// Total stars across all repos
export const selectTotalStars = createSelector(
  selectRepos,
  (repos) => repos.reduce((sum, r) => sum + r.stargazers_count, 0)
)

// Total forks
export const selectTotalForks = createSelector(
  selectRepos,
  (repos) => repos.reduce((sum, r) => sum + r.forks_count, 0)
)

// Filtered + sorted repos for the Repos page (takes external filter param)
export const selectFilteredRepos = createSelector(
  [selectRepos, (_state: RootState, filters: RepoFilters) => filters],
  (repos, { sort, language, search }) => {
    let result = [...repos]

    if (language) result = result.filter((r) => r.language === language)
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q)
      )
    }

    result.sort((a, b) => {
      switch (sort) {
        case 'stars': return b.stargazers_count - a.stargazers_count
        case 'forks': return b.forks_count - a.forks_count
        case 'updated': return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        case 'created': return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        default: return 0
      }
    })

    return result
  }
)

// All unique languages for the filter dropdown
export const selectUniqueLanguages = createSelector(
  selectRepos,
  (repos) =>
    [...new Set(repos.map((r) => r.language).filter(Boolean) as string[])].sort()
)
