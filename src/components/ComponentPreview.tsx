import type { ReactNode } from 'react'
import { CodeBlock } from './CodeBlock'
import s from './ComponentPreview.module.css'

type PreviewTheme = 'light' | 'dark' | 'gradient'

interface ComponentPreviewProps {
  id: string
  name: string
  tag?: string
  description: string
  theme?: PreviewTheme
  code: string
  children: ReactNode
  divider?: boolean
}

const themeClass: Record<PreviewTheme, string> = {
  light: s.previewLight,
  dark: s.previewDark,
  gradient: s.previewGradient,
}

export function ComponentPreview({
  id,
  name,
  tag,
  description,
  theme = 'light',
  code,
  children,
  divider = true,
}: ComponentPreviewProps) {
  return (
    <>
      <div id={id} className={s.root}>
        <div className={s.heading}>
          <h3 className={s.name}>{name}</h3>
          {tag && <span className={s.tag}>{tag}</span>}
        </div>
        <p className={s.description}>{description}</p>

        <div className={[s.preview, themeClass[theme]].join(' ')}>
          {children}
        </div>

        <CodeBlock code={code} />
      </div>

      {divider && <div className={s.divider} />}
    </>
  )
}
