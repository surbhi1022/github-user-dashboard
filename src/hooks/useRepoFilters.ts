import { useSearchParams } from 'react-router-dom'
import { useCallback } from 'react'
import type { RepoFilters } from '@/types/github.types'

export function useRepoFilters(): [RepoFilters, (patch: Partial<RepoFilters>) => void] {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters: RepoFilters = {
    sort: (searchParams.get('sort') as RepoFilters['sort']) ?? 'stars',
    language: searchParams.get('language') ?? '',
    search: searchParams.get('search') ?? '',
  }

  const setFilters = useCallback(
    (patch: Partial<RepoFilters>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        Object.entries(patch).forEach(([key, value]) => {
          if (value) {
            next.set(key, value)
          } else {
            next.delete(key)
          }
        })
        return next
      })
    },
    [setSearchParams]
  )

  return [filters, setFilters]
}
