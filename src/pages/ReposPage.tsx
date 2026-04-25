import { useAppSelector } from '@/app/hooks'
import {
  selectFilteredRepos,
  selectUniqueLanguages,
  selectReposStatus,
} from '@/features/github/githubSelectors'
import { useRepoFilters } from '@/hooks/useRepoFilters'
import type { RootState } from '@/app/store'
import { formatDistanceToNow, parseISO } from 'date-fns'
import styles from './ReposPage.module.css'
import type { RepoFilters } from '@/types/github.types'

const SORT_OPTIONS: { label: string; value: RepoFilters['sort'] }[] = [
  { label: 'Stars', value: 'stars' },
  { label: 'Forks', value: 'forks' },
  { label: 'Last updated', value: 'updated' },
  { label: 'Newest', value: 'created' },
]

export default function ReposPage() {
  const [filters, setFilters] = useRepoFilters()
  const status = useAppSelector(selectReposStatus)

  // Pass filters to the memoized selector
  const repos = useAppSelector((state: RootState) => selectFilteredRepos(state, filters))
  const languages = useAppSelector(selectUniqueLanguages)

  if (status === 'loading') {
    return <div className={styles.loading}>Loading repositories…</div>
  }

  return (
    <div className={styles.root}>
      <h1 className={styles.pageTitle}>Repositories</h1>

      {/* Filter bar */}
      <div className={styles.filterBar}>
        <input
          className={styles.search}
          type="text"
          placeholder="Search repositories…"
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />

        <select
          className={styles.select}
          value={filters.language}
          onChange={(e) => setFilters({ language: e.target.value })}
        >
          <option value="">All languages</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>

        <div className={styles.sortGroup}>
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`${styles.sortBtn} ${filters.sort === opt.value ? styles.sortActive : ''}`}
              onClick={() => setFilters({ sort: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.count}>{repos.length} repositories</p>

      {/* Repo grid */}
      <div className={styles.grid}>
        {repos.map((repo) => (
          <article key={repo.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className={styles.repoName}
              >
                {repo.name}
              </a>
              {repo.visibility === 'private' && (
                <span className={styles.badge}>private</span>
              )}
            </div>

            {repo.description && (
              <p className={styles.desc}>{repo.description}</p>
            )}

            <div className={styles.cardFooter}>
              {repo.language && (
                <span className={styles.lang}>{repo.language}</span>
              )}
              <span className={styles.meta}>★ {repo.stargazers_count.toLocaleString()}</span>
              <span className={styles.meta}>⑂ {repo.forks_count}</span>
              <span className={styles.meta}>
                {formatDistanceToNow(parseISO(repo.updated_at), { addSuffix: true })}
              </span>
            </div>
          </article>
        ))}
      </div>

      {repos.length === 0 && (
        <div className={styles.empty}>No repositories match your filters.</div>
      )}
    </div>
  )
}
