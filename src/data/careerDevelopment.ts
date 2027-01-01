/** One goal, course or project on the Career Development page. */
export type CareerItem = {
  title: string
  description: string
  /** A short label such as "In progress". */
  status: string
  /** A date or the next step. */
  detail: string
  /** A whole number from 0 to 100. */
  progress: number
}

export type CareerSection = {
  id: string
  title: string
  items: CareerItem[]
}

// SAMPLE CONTENT: everything below is made up. Replace it with your own goals,
// courses and projects. To add another one, copy a { ... } block and edit it.
export const careerSections: CareerSection[] = [
  {
    id: 'goals',
    title: 'Career goals',
    items: [
      {
        title: 'Become a confident React developer',
        description: 'Build and launch three small apps.',
        status: 'In progress',
        detail: 'Target: June 2027',
        progress: 50,
      },
      {
        title: 'Earn a web development certificate',
        description: 'Finish the course work and pass the exam.',
        status: 'In progress',
        detail: 'Target: September 2027',
        progress: 30,
      },
      {
        title: 'Grow my freelance work',
        description: 'Win two clients who come back for more.',
        status: 'Just started',
        detail: 'Target: December 2027',
        progress: 15,
      },
    ],
  },
  {
    id: 'courses',
    title: 'Current courses',
    items: [
      {
        title: 'React fundamentals',
        description: 'Components, props and state.',
        status: 'In progress',
        detail: 'Next: Handling forms',
        progress: 60,
      },
      {
        title: 'TypeScript basics',
        description: 'Safer code with types.',
        status: 'In progress',
        detail: 'Next: Describing objects',
        progress: 35,
      },
    ],
  },
  {
    id: 'freelance-projects',
    title: 'Freelance projects',
    items: [
      {
        title: 'Restaurant website',
        description: 'Sample client A: a five-page site with a menu.',
        status: 'In progress',
        detail: 'Next: Build the menu page',
        progress: 70,
      },
      {
        title: 'Online shop redesign',
        description: 'Sample client B: a fresh look for the product pages.',
        status: 'Planning',
        detail: 'Next: Share the first design',
        progress: 20,
      },
    ],
  },
]
