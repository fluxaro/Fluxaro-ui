import { useState } from 'react'
import s from './CodeBlock.module.css'

interface CodeBlockProps {
  code: string
  lang?: string
}

export function CodeBlock({ code, lang = 'tsx' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    void navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className={s.root}>
      <div className={s.header}>
        <span className={s.lang}>{lang}</span>
        <button
          className={[s.copy, copied ? s.copiedState : ''].join(' ')}
          onClick={handleCopy}
          type="button"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre className={s.pre}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
