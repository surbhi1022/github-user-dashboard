import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './SearchPage.module.css'

export default function SearchPage() {
  const [input, setInput] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    navigate(`/dashboard/${trimmed}`)
  }

  return (
    <main className={styles.root}>
      <div className={styles.hero}>
        <h1 className={styles.heading}>GitHub Analytics</h1>
        <p className={styles.sub}>
          Enter any GitHub username to explore their activity dashboard
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputWrapper}>
            <span className={styles.at}>@</span>
            <input
              className={styles.input}
              type="text"
              placeholder="torvalds"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          <button className={styles.btn} type="submit" disabled={!input.trim()}>
            Explore →
          </button>
        </form>

        <div className={styles.suggestions}>
          {['torvalds', 'gaearon', 'sindresorhus', 'antfu'].map((name) => (
            <button
              key={name}
              className={styles.chip}
              onClick={() => navigate(`/dashboard/${name}`)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}
