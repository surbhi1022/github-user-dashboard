import { useAppSelector } from '@/app/hooks'
import { selectEvents, selectEventsStatus } from '@/features/github/githubSelectors'
import { formatDistanceToNow, parseISO } from 'date-fns'
import styles from './ActivityPage.module.css'
import type { GithubEvent } from '@/types/github.types'

// Map event types to human-readable labels and colours
function describeEvent(event: GithubEvent): { label: string; color: string } {
  switch (event.type) {
    case 'PushEvent': return { label: 'Pushed to', color: '#58a6ff' }
    case 'CreateEvent': return { label: 'Created', color: '#3fb950' }
    case 'DeleteEvent': return { label: 'Deleted in', color: '#f85149' }
    case 'WatchEvent': return { label: 'Starred', color: '#d29922' }
    case 'ForkEvent': return { label: 'Forked', color: '#8b949e' }
    case 'IssuesEvent': return { label: 'Opened issue in', color: '#f78166' }
    case 'PullRequestEvent': return { label: 'Pull request in', color: '#d2a8ff' }
    case 'IssueCommentEvent': return { label: 'Commented on', color: '#8b949e' }
    case 'ReleaseEvent': return { label: 'Released in', color: '#3fb950' }
    default: return { label: event.type, color: '#8b949e' }
  }
}

export default function ActivityPage() {
  const events = useAppSelector(selectEvents)
  const status = useAppSelector(selectEventsStatus)

  if (status === 'loading') {
    return <div className={styles.loading}>Loading activity…</div>
  }

  // Group events by day
  const grouped = events.reduce<Record<string, GithubEvent[]>>((acc, e) => {
    const day = e.created_at.slice(0, 10)
      ; (acc[day] ??= []).push(e)
    return acc
  }, {})

  return (
    <div className={styles.root}>
      <h1 className={styles.pageTitle}>Recent Activity</h1>

      {Object.entries(grouped).map(([day, dayEvents]) => (
        <div key={day} className={styles.dayGroup}>
          <h2 className={styles.dayLabel}>
            {new Date(day).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </h2>

          <ul className={styles.eventList}>
            {dayEvents.map((e) => {
              const { label, color } = describeEvent(e)
              return (
                <li key={e.id} className={styles.eventItem}>
                  <span className={styles.dot} style={{ background: color }} />
                  <span className={styles.label} style={{ color }}>{label}</span>
                  <span className={styles.repo}>{e.repo.name}</span>
                  <span className={styles.time}>
                    {formatDistanceToNow(parseISO(e.created_at), { addSuffix: true })}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      ))}

      {events.length === 0 && status === 'succeeded' && (
        <div className={styles.empty}>No recent public activity found.</div>
      )}
    </div>
  )
}
