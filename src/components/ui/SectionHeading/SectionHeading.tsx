import { Reveal } from '../Reveal/Reveal'
import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  title: string
  center?: boolean
}

export function SectionHeading({ title, center }: SectionHeadingProps) {
  return (
    <div className={`${styles.heading} ${center ? styles.center : ''}`}>
      <Reveal delay={0.08}>
        <h2 className={styles.title}>{title}</h2>
      </Reveal>
    </div>
  )
}
