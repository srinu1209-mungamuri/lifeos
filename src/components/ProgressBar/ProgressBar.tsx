import styles from './ProgressBar.module.css'

type ProgressBarProps = {
  /** Describes the bar to people using a screen reader. */
  label: string
  /** A whole number from 0 to 100. */
  value: number
}

export function ProgressBar({ label, value }: ProgressBarProps) {
  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <div className={styles.fill} style={{ width: `${value}%` }} />
    </div>
  )
}
