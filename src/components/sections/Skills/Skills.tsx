import { usePreferences } from '../../../hooks/usePreferences'
import { Reveal } from '../../ui/Reveal/Reveal'
import { SectionHeading } from '../../ui/SectionHeading/SectionHeading'
import styles from './Skills.module.css'

export function Skills() {
  const { t } = usePreferences()
  const skills = t.skills.items
  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <SectionHeading title={t.skills.title} />
        <ul className={styles.grid}>
          {skills.map((skill, i) => (
            <Reveal as="li" key={i} delay={(i % 3) * 0.1}>
              <div className={styles.card}>
                <h3 className={styles.title}>{skill.title}</h3>
                <p className={styles.text}>{skill.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
