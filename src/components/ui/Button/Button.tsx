import type { ReactNode } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Button.module.css'

interface ButtonProps {
  href?: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  icon?: IconName
  external?: boolean
  note?: string
  onClick?: () => void
  ariaLabel?: string
}

export function Button({ href, children, variant = 'ghost', icon, external, note, onClick, ariaLabel }: ButtonProps) {
  const common = {
    className: `${styles.button} ${styles[variant]} ${note ? styles.withNote : ''}`,
    onClick,
    'aria-label': ariaLabel,
  }
  const content = (
    <>
      {icon && <Icon name={icon} className={styles.icon} />}
      <span className={styles.label}>
        {children}
        {note && <small className={styles.note}>{note}</small>}
      </span>
    </>
  )

  if (!href) {
    return (
      <button type="button" {...common}>
        {content}
      </button>
    )
  }
  return (
    <a href={href} {...common} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {content}
    </a>
  )
}
