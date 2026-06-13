import s from './PageHeader.module.css'

interface PageHeaderProps {
  badge?: string
  title: string
  description: string
}

export function PageHeader({ badge, title, description }: PageHeaderProps) {
  return (
    <div className={s.root}>
      {badge && <div className={s.badge}>{badge}</div>}
      <h1 className={s.h1}>{title}</h1>
      <p className={s.lead}>{description}</p>
    </div>
  )
}
