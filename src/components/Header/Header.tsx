import { useState } from 'react'
import styles from './Header.module.css'

function formatToday() {
  return new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function Header() {
  // Reads the date once, when the page opens.
  const [today] = useState(formatToday)

  return (
    <header className={styles.header}>
      <h1 className={styles.name}>LifeOS</h1>
      <p className={styles.date}>{today}</p>
    </header>
  )
}
