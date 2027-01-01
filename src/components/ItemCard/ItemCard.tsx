import type { CareerItem } from '../../data/careerDevelopment'
import { ProgressBar } from '../ProgressBar/ProgressBar'
import styles from './ItemCard.module.css'

type ItemCardProps = {
  item: CareerItem
}

export function ItemCard({ item }: ItemCardProps) {
  const { title, description, status, detail, progress } = item

  return (
    <article className={styles.card}>
      <p className={styles.status}>{status}</p>

      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.muted}>{description}</p>
      </div>

      <div className={styles.progress}>
        <div className={styles.progressHeader}>
          <span className={styles.detail}>{detail}</span>
          <span className={styles.percentage}>{progress}%</span>
        </div>
        <ProgressBar label={`${title} progress`} value={progress} />
      </div>
    </article>
  )
}
