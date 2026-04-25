import { useParams, NavLink, Outlet, Navigate } from 'react-router-dom'
import { useGithubData } from '@/hooks/useGithubData'
import styles from './DashboardLayout.module.css'

export default function DashboardLayout() {
  const { username = '' } = useParams<{ username: string }>()
  const { user, isLoading, isError, error } = useGithubData(username)

  if (!username) return <Navigate to="/" replace />

  return (
    <div className={styles.root}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        {isLoading && (
          <div className={styles.avatarSkeleton} />
        )}
        {user && (
          <>
            <img
              className={styles.avatar}
              src={user.avatar_url}
              alt={user.login}
            />
            <h2 className={styles.name}>{user.name ?? user.login}</h2>
            <p className={styles.login}>@{user.login}</p>
            {user.bio && <p className={styles.bio}>{user.bio}</p>}

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statVal}>{user.public_repos}</span>
                <span className={styles.statLabel}>Repos</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statVal}>{user.followers}</span>
                <span className={styles.statLabel}>Followers</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statVal}>{user.following}</span>
                <span className={styles.statLabel}>Following</span>
              </div>
            </div>
          </>
        )}

        <nav className={styles.nav}>
          <NavLink
            to={`/dashboard/${username}/overview`}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Overview
          </NavLink>
          <NavLink
            to={`/dashboard/${username}/repos`}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Repositories
          </NavLink>
          <NavLink
            to={`/dashboard/${username}/activity`}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Activity
          </NavLink>
        </nav>

        <button
          className={styles.changeUser}
          onClick={() => window.history.back()}
        >
          ← Change user
        </button>
      </aside>

      {/* Main content — Outlet renders child routes */}
      <main className={styles.main}>
        {isError && (
          <div className={styles.error}>
            {error ?? 'Something went wrong'}
          </div>
        )}
        {!isError && <Outlet />}
      </main>
    </div>
  )
}
