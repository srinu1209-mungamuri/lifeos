import { CategoryGrid } from '../../components/CategoryGrid/CategoryGrid'
import { Header } from '../../components/Header/Header'
import { categories } from '../../data/categories'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <CategoryGrid categories={categories} />
      </main>
    </div>
  )
}
