import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { useAppSelector } from '@/app/hooks'
import {
  selectLanguageStats,
  selectTopReposByStars,
  selectActivityLast30Days,
  selectTotalStars,
  selectTotalForks,
  selectRepos,
  selectUserStatus,
} from '@/features/github/githubSelectors'
import { format, parseISO } from 'date-fns'
import styles from './OverviewPage.module.css'

const LANG_COLORS = [
  '#58a6ff', '#3fb950', '#f78166', '#d2a8ff',
  '#ffa657', '#79c0ff', '#56d364', '#ff7b72',
]

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className={styles.statCard}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}</span>
    </div>
  )
}

export default function OverviewPage() {
  const userStatus = useAppSelector(selectUserStatus)
  const repos = useAppSelector(selectRepos)
  const totalStars = useAppSelector(selectTotalStars)
  const totalForks = useAppSelector(selectTotalForks)
  const languageStats = useAppSelector(selectLanguageStats)
  const topRepos = useAppSelector(selectTopReposByStars)
  const activity = useAppSelector(selectActivityLast30Days)

  const isLoading = userStatus === 'loading'

  if (isLoading) {
    return <div className={styles.loading}>Loading analytics…</div>
  }

  const totalCommits = activity.reduce((s, d) => s + d.count, 0)

  return (
    <div className={styles.root}>
      <h1 className={styles.pageTitle}>Overview</h1>

      {/* Stat cards */}
      <div className={styles.cardRow}>
        <StatCard label="Public repos" value={repos.length} />
        <StatCard label="Total stars" value={totalStars} />
        <StatCard label="Total forks" value={totalForks} />
        <StatCard label="Commits (30d)" value={totalCommits} />
      </div>

      {/* Activity chart */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Push activity — last 30 days</h2>
        <div className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={activity} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#58a6ff" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#58a6ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                tickFormatter={(v: string) => format(parseISO(v), 'MMM d')}
                tick={{ fill: '#8b949e', fontSize: 11 }}
                tickLine={false}
                interval={6}
              />
              <YAxis tick={{ fill: '#8b949e', fontSize: 11 }} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: 6 }}
                labelStyle={{ color: '#8b949e', fontSize: 12 }}
                itemStyle={{ color: '#58a6ff' }}
                labelFormatter={(v: string) => format(parseISO(v), 'MMM d, yyyy')}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#58a6ff"
                strokeWidth={2}
                fill="url(#actGrad)"
                name="pushes"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Bottom two-col: languages + top repos */}
      <div className={styles.twoCol}>
        {/* Language pie */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Languages</h2>
          <div className={styles.chartWrap}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={languageStats}
                  dataKey="count"
                  nameKey="language"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  strokeWidth={0}
                >
                  {languageStats.map((_, i) => (
                    <Cell key={i} fill={LANG_COLORS[i % LANG_COLORS.length]} />
                  ))}
                </Pie>
                <Legend
                  formatter={(v: string) => (
                    <span style={{ color: '#8b949e', fontSize: 12 }}>{v}</span>
                  )}
                />
                <Tooltip
                  contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: 6 }}
                  itemStyle={{ color: '#e6edf3', fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Top repos */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Top repositories by stars</h2>
          <ul className={styles.repoList}>
            {topRepos.slice(0, 6).map((repo) => (
              <li key={repo.id} className={styles.repoItem}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.repoName}
                >
                  {repo.name}
                </a>
                <span className={styles.repoStars}>★ {repo.stargazers_count.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
