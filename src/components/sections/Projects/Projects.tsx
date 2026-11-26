import { useState } from 'react'
import { isEmbedded } from '../../../data/site'
import { usePreferences } from '../../../hooks/usePreferences'
import { formatDate } from '../../../lib/format'
import { isGame, localizeProject } from '../../../lib/projects'
import { projectHref } from '../../../lib/router'
import type { Project } from '../../../types'
import { DownloadButton } from '../../project/DownloadButton/DownloadButton'
import { PlayFrame } from '../../project/PlayFrame/PlayFrame'
import { ProjectShot } from '../../project/ProjectShot/ProjectShot'
import { Button } from '../../ui/Button/Button'
import { Reveal } from '../../ui/Reveal/Reveal'
import { SectionHeading } from '../../ui/SectionHeading/SectionHeading'
import styles from './Projects.module.css'

export function Projects({ projects }: { projects: Project[] }) {
  const { t, lang } = usePreferences()
  const [playing, setPlaying] = useState<Project | null>(null)

  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <SectionHeading title={t.projects.title} />
        <div className={styles.list}>
          {projects.map((raw) => {
            const project = localizeProject(raw, lang)
            const embedded = isEmbedded(project.slug)
            return (
              <Reveal as="article" key={project.id} className={`${styles.project} shot-hover`}>
                <a href={projectHref(project.slug)} className={styles.shot} tabIndex={-1} aria-hidden="true">
                  <ProjectShot project={project} />
                </a>
                <div className={styles.body}>
                  <span className={styles.number}>
                    {project.tags.slice(0, 2).join(' / ')} · {t.projects.updated} {formatDate(project.updatedAt, lang)}
                  </span>
                  <h3 className={styles.title}>
                    <a href={projectHref(project.slug)}>{project.title}</a>
                  </h3>
                  <p className={styles.text}>{project.text}</p>
                  <div className={styles.actions}>
                    <Button href={projectHref(project.slug)} variant="primary" icon="next">
                      {t.projects.more}
                    </Button>
                    {embedded && (
                      <Button icon="play" onClick={() => setPlaying(project)}>
                        {isGame(raw) ? t.projects.play : t.projects.tryIt}
                      </Button>
                    )}
                    {project.telegram && (
                      <Button href={project.telegram} icon="send" external>
                        {t.projects.telegram}
                      </Button>
                    )}
                    <DownloadButton project={project} />
                    {project.demo && (
                      <Button href={project.demo} icon="external" external>
                        {t.projects.demo}
                      </Button>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
      <PlayFrame open={Boolean(playing)} slug={playing?.slug ?? ''} title={playing?.title ?? ''} onClose={() => setPlaying(null)} />
    </section>
  )
}
