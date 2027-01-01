import type { Category } from '../../data/categories'
import { CategoryCard } from '../CategoryCard/CategoryCard'
import styles from './CategoryGrid.module.css'

type CategoryGridProps = {
  categories: Category[]
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <ul className={styles.grid}>
      {categories.map((category) => (
        <li key={category.id} className={styles.item}>
          <CategoryCard category={category} />
        </li>
      ))}
    </ul>
  )
}
