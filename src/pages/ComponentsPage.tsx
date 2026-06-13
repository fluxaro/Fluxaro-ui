import {
  ButtonLoob,
  ButtonGlass,
  ButtonNeon,
  ButtonSoft,
  ButtonBold,
} from 'fluxaro-ui'
import { PageHeader } from '../components/PageHeader'
import { ComponentPreview } from '../components/ComponentPreview'
import s from './docs.module.css'

export function ComponentsPage() {
  return (
    <div>
      <PageHeader
        badge="Components"
        title="Button Components"
        description="Five pre-built button styles, each with a distinct visual personality. All share the same props API."
      />

      <section className={s.section}>
        <p className={s.p}>
          Every button accepts the full{' '}
          <code className={s.inlineCode}>ButtonHTMLAttributes&lt;HTMLButtonElement&gt;</code>{' '}
          interface — <code className={s.inlineCode}>onClick</code>,{' '}
          <code className={s.inlineCode}>disabled</code>, <code className={s.inlineCode}>aria-*</code>,{' '}
          <code className={s.inlineCode}>style</code> and more. Hover states are handled internally.
        </p>
      </section>

      {/* ── ButtonLoob ── */}
      <ComponentPreview
        id="loob"
        name="ButtonLoob"
        tag="Default"
        theme="light"
        description="Clean neutral surface for standard actions in light-mode SaaS interfaces. White background with a subtle border and soft lift on hover."
        code={`import { ButtonLoob } from 'fluxaro-ui'

<ButtonLoob onClick={() => {}}>Get started</ButtonLoob>`}
      >
        <ButtonLoob>Get started</ButtonLoob>
      </ComponentPreview>

      {/* ── ButtonGlass ── */}
      <ComponentPreview
        id="glass"
        name="ButtonGlass"
        tag="Glassmorphism"
        theme="gradient"
        description="Frosted-glass layer with backdrop-filter blur and a soft inner highlight. Designed for use over gradients, hero images, or rich backgrounds."
        code={`import { ButtonGlass } from 'fluxaro-ui'

<ButtonGlass onClick={() => {}}>Learn more</ButtonGlass>`}
      >
        <ButtonGlass>Learn more</ButtonGlass>
      </ComponentPreview>

      {/* ── ButtonNeon ── */}
      <ComponentPreview
        id="neon"
        name="ButtonNeon"
        tag="Cyber UI"
        theme="dark"
        description="Dark surface with a glowing #00f5d4 border and expanding neon shadow on hover. Best on dark backgrounds for futuristic interfaces."
        code={`import { ButtonNeon } from 'fluxaro-ui'

<ButtonNeon onClick={() => {}}>Launch app</ButtonNeon>`}
      >
        <ButtonNeon>Launch app</ButtonNeon>
      </ComponentPreview>

      {/* ── ButtonSoft ── */}
      <ComponentPreview
        id="soft"
        name="ButtonSoft"
        tag="Minimal"
        theme="light"
        description="Shadowless surface with a thin border and calm color shift on hover. Use as a secondary action alongside a more prominent button."
        code={`import { ButtonSoft } from 'fluxaro-ui'

<ButtonSoft onClick={() => {}}>Cancel</ButtonSoft>`}
      >
        <ButtonSoft>Cancel</ButtonSoft>
      </ComponentPreview>

      {/* ── ButtonBold ── */}
      <ComponentPreview
        id="bold"
        name="ButtonBold"
        tag="CTA"
        theme="light"
        description="Purple gradient with strong box-shadow and a deeper shift on hover. Use as the primary call-to-action where maximum visual weight is needed."
        code={`import { ButtonBold } from 'fluxaro-ui'

<ButtonBold onClick={() => {}}>Start free trial</ButtonBold>`}
        divider={false}
      >
        <ButtonBold>Start free trial</ButtonBold>
      </ComponentPreview>
    </div>
  )
}
