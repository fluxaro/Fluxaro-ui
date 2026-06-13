import { PageHeader } from '../components/PageHeader'
import { CodeBlock } from '../components/CodeBlock'
import s from './docs.module.css'

export function InstallationPage() {
  return (
    <div>
      <PageHeader
        badge="Getting Started"
        title="Installation"
        description="Add Fluxaro UI to your React project in under a minute."
      />

      <section className={s.section}>
        <h2 className={s.h2}>Requirements</h2>
        <p className={s.p}>
          Fluxaro UI requires React 18 or higher as a peer dependency. It ships
          zero runtime dependencies — styles are applied via inline CSS so there
          is no stylesheet to import.
        </p>
        <ul className={s.ul}>
          <li>Node.js ≥ 18</li>
          <li>React ≥ 18.0.0</li>
          <li>ReactDOM ≥ 18.0.0</li>
          <li>TypeScript ≥ 4.9 (optional but recommended)</li>
        </ul>
      </section>

      <div className={s.divider} />

      <section className={s.section}>
        <h2 className={s.h2}>Install the package</h2>
        <p className={s.p}>Run one of the following in your project root:</p>

        <CodeBlock lang="bash" code="npm install fluxaro-ui" />

        <div style={{ marginTop: '12px' }}>
          <CodeBlock lang="bash" code="yarn add fluxaro-ui" />
        </div>

        <div style={{ marginTop: '12px' }}>
          <CodeBlock lang="bash" code="pnpm add fluxaro-ui" />
        </div>
      </section>

      <div className={s.divider} />

      <section className={s.section}>
        <h2 className={s.h2}>Peer dependencies</h2>
        <p className={s.p}>
          If React is not already in your project, install it alongside:
        </p>
        <CodeBlock lang="bash" code="npm install react react-dom" />
      </section>

      <div className={s.divider} />

      <section className={s.section}>
        <h2 className={s.h2}>TypeScript support</h2>
        <p className={s.p}>
          TypeScript declarations are bundled with the package — no{' '}
          <code className={s.inlineCode}>@types/</code> package needed. Every
          component exports its own props type for full type safety.
        </p>
        <CodeBlock
          code={`import { ButtonBold } from 'fluxaro-ui'
import type { ButtonBoldProps } from 'fluxaro-ui'`}
        />
      </section>
    </div>
  )
}
