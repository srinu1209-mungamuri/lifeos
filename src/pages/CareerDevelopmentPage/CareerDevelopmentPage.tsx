import { useEffect } from 'react'
import { Link } from 'react-router'
import bannerImage from '../../assets/categories/career-development.jpg'
import { ItemCard } from '../../components/ItemCard/ItemCard'
import { careerSections } from '../../data/careerDevelopment'
import styles from './CareerDevelopmentPage.module.css'

export function CareerDevelopmentPage() {
  // Names the browser tab, and starts at the top even if the homepage was scrolled.
  useEffect(() => {
    document.title = 'Career Development | LifeOS'
    window.scrollTo(0, 0)
    return () => {
      document.title = 'LifeOS'
    }
  }, [])

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <Link className={styles.back} to="/">
          <span aria-hidden="true">←</span> Back to LifeOS
        </Link>
      </nav>

      <main className={styles.content}>
        <header className={styles.banner}>
          <img className={styles.bannerImage} src={bannerImage} alt="" />
          <div className={styles.bannerText}>
            <h1 className={styles.name}>Career Development</h1>
            <p className={styles.description}>My goals, courses and freelance work</p>
          </div>
        </header>

        {careerSections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id} className={styles.sectionTitle}>
              {section.title}
            </h2>
            <ul className={styles.items}>
              {section.items.map((item) => (
                <li key={item.title}>
                  <ItemCard item={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  )
}
