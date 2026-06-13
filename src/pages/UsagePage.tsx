import { PageHeader } from '../components/PageHeader'
import { CodeBlock } from '../components/CodeBlock'
import s from './docs.module.css'

export function UsagePage() {
  return (
    <div>
      <PageHeader
        badge="Usage"
        title="Using Fluxaro UI"
        description="Import any component directly — no provider or global setup required."
      />

      <section className={s.section}>
        <h2 className={s.h2}>Basic import</h2>
        <p className={s.p}>
          Every component is a named export from the root package. Import only
          what you need — the library is fully tree-shakeable.
        </p>
        <CodeBlock
          code={`import { ButtonLoob } from 'fluxaro-ui'

export function MyComponent() {
  return <ButtonLoob>Click me</ButtonLoob>
}`}
        />
      </section>

      <div className={s.divider} />

      <section className={s.section}>
        <h2 className={s.h2}>Importing multiple components</h2>
        <CodeBlock
          code={`import {
  ButtonLoob,
  ButtonGlass,
  ButtonNeon,
  ButtonSoft,
  ButtonBold,
} from 'fluxaro-ui'`}
        />
      </section>

      <div className={s.divider} />

      <section className={s.section}>
        <h2 className={s.h2}>Passing HTML button attributes</h2>
        <p className={s.p}>
          All buttons extend{' '}
          <code className={s.inlineCode}>ButtonHTMLAttributes&lt;HTMLButtonElement&gt;</code>.
          Any native button prop — <code className={s.inlineCode}>onClick</code>,{' '}
          <code className={s.inlineCode}>disabled</code>,{' '}
          <code className={s.inlineCode}>type</code>,{' '}
          <code className={s.inlineCode}>aria-*</code> — works out of the box.
        </p>
        <CodeBlock
          code={`<ButtonBold
  onClick={() => console.log('clicked')}
  disabled={isLoading}
  aria-label="Submit form"
>
  {isLoading ? 'Loading…' : 'Submit'}
</ButtonBold>`}
        />
      </section>

      <div className={s.divider} />

      <section className={s.section}>
        <h2 className={s.h2}>Style overrides</h2>
        <p className={s.p}>
          Pass a <code className={s.inlineCode}>style</code> prop to override
          specific CSS properties. Vibe styles are still applied as a base — your
          overrides are merged on top.
        </p>
        <CodeBlock
          code={`<ButtonLoob style={{ width: '100%', borderRadius: '6px' }}>
  Full-width button
</ButtonLoob>`}
        />
      </section>

      <div className={s.divider} />

      <section className={s.section}>
        <h2 className={s.h2}>Picking the right vibe</h2>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Component</th>
              <th>When to use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code className={s.inlineCode}>ButtonLoob</code></td>
              <td>Default action in light-mode SaaS interfaces</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>ButtonGlass</code></td>
              <td>Overlaid on gradients, hero images, or rich backgrounds</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>ButtonNeon</code></td>
              <td>Dark-mode dashboards, futuristic / gaming UIs</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>ButtonSoft</code></td>
              <td>Secondary actions, cancel / dismiss flows</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>ButtonBold</code></td>
              <td>Primary CTA, sign-up flows, marketing pages</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  )
}
