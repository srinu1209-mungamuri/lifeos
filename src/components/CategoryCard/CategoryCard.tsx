import { Link } from 'react-router'
import type { Category } from '../../data/categories'
import { ProgressBar } from '../ProgressBar/ProgressBar'
import styles from './CategoryCard.module.css'

type CategoryCardProps = {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { name, description, path, image, imagePosition, goal, activities, progress } = category

  const card = (
    <article className={styles.card}>
      <div className={styles.media}>
        {/* The empty alt tells screen readers this picture is decoration. */}
        <img
          className={styles.image}
          src={image}
          alt=""
          style={{ objectPosition: imagePosition }}
        />
      </div>

      <div className={styles.body}>
        <header>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.description}>{description}</p>
        </header>

        <div>
          <p className={styles.label}>Today's goal</p>
          <p className={styles.goal}>{goal}</p>
        </div>

        <ul className={styles.activities} aria-label="Today's activities">
          {activities.map((activity) => (
            <li key={activity} className={styles.pill}>
              {activity}
            </li>
          ))}
        </ul>

        <div className={styles.progress}>
          <div className={styles.progressHeader}>
            <span className={styles.label}>Progress</span>
            <span className={styles.percentage}>{progress}%</span>
          </div>
          <ProgressBar label={`${name} progress`} value={progress} />
        </div>
      </div>
    </article>
  )

  // Only categories that have a page become links.
  if (!path) return card
  return (
    <Link className={styles.link} to={path}>
      {card}
    </Link>
  )
}
