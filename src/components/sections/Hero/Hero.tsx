import { usePreferences } from '../../../hooks/usePreferences'
import { useTyping } from '../../../hooks/useTyping'
import { projectHref } from '../../../lib/router'
import { Icon } from '../../ui/Icon/Icon'
import { Button } from '../../ui/Button/Button'
import styles from './Hero.module.css'

export function Hero({ name, github }: { name: string; github: string }) {
  const { t } = usePreferences()
  const typed = useTyping(t.hero.roles)
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div>
          <h1 className={styles.title}>
            <span>{t.hero.hello} {t.hero.firstName}</span>
            <strong>{name}</strong>
          </h1>
          <p className={styles.typed} aria-hidden="true">
            <b>›</b> {typed}<i />
          </p>
          <p className={styles.lead}>{t.hero.about}</p>
          <div className={styles.actions}>
            <Button href="#projects" variant="primary">{t.hero.projects}</Button>
            <Button href={github} icon="github" external>GitHub</Button>
          </div>
        </div>
        <a className={styles.feature} href={projectHref('ahk-binder')}>
          <div className={styles.cover}>
            <span>Majestic RP</span>
            <img src="images/keyboard.webp" alt="" width="1050" height="440" fetchPriority="high" />
          </div>
          <div className={styles.caption}>
            <div><small>Windows / AutoHotkey v2</small><strong>Binder by Hatiksu</strong></div>
            <span><Icon name="next" size={22} /></span>
          </div>
        </a>
      </div>
    </section>
  )
}
