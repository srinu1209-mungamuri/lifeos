// PHOTOS: sources are listed in src/assets/categories/CREDITS.md. To use your own
// picture, add it to that folder and change the file name on the matching line.
import careerImage from '../assets/categories/career-development.jpg'
import gamingImage from '../assets/categories/gaming.jpg'
import fitnessImage from '../assets/categories/fitness.jpg'
import habitsImage from '../assets/categories/habits.jpg'
import jobImage from '../assets/categories/job.jpg'

/** The information every category card needs. */
export type Category = {
  id: string
  name: string
  description: string
  /** The address of this category's page. Leave it out if there is no page yet. */
  path?: string
  image: string
  /** Which part of the photo stays visible when cropped, e.g. 'center 20%'. */
  imagePosition?: string
  goal: string
  activities: string[]
  /** A whole number from 0 to 100. */
  progress: number
}

// SAMPLE CONTENT: the goals, activities and progress below are made up so the
// design can be judged. Nothing is tracked or saved yet.
export const categories: Category[] = [
  {
    id: 'career-development',
    name: 'Career Development',
    path: '/career-development',
    description: 'Learn skills for your next step',
    image: careerImage,
    goal: 'Study React for 45 minutes',
    activities: ['Course', 'Practice', 'Notes'],
    progress: 50,
  },
  {
    id: 'job',
    name: 'Job',
    description: 'Focus on the work that matters',
    image: jobImage,
    goal: 'Finish the top three tasks',
    activities: ['Deep work', 'Meetings'],
    progress: 75,
  },
  {
    id: 'fitness',
    name: 'Fitness',
    description: 'Build strength and stay consistent',
    image: fitnessImage,
    goal: 'Finish an upper-body workout',
    activities: ['Warm-up', 'Strength', 'Stretch'],
    progress: 65,
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Play with purpose and unwind',
    image: gamingImage,
    imagePosition: 'center 35%',
    goal: 'Complete one story mission',
    activities: ['Story', 'Co-op'],
    progress: 40,
  },
  {
    id: 'habits',
    name: 'Habits',
    description: 'Small actions, repeated daily',
    image: habitsImage,
    imagePosition: 'center 20%',
    goal: 'Complete four daily habits',
    activities: ['Water', 'Reading', 'Sleep'],
    progress: 50,
  },
]
