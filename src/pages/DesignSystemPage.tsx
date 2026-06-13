import { PageHeader } from '../components/PageHeader'
import { CodeBlock } from '../components/CodeBlock'
import s from './docs.module.css'
import ds from './DesignSystemPage.module.css'

export function DesignSystemPage() {
  return (
    <div>
      <PageHeader
        badge="Design System"
        title="Design System"
        description="The principles, tokens, and decisions behind Fluxaro UI's visual language."
      />

      {/* ── Vibe philosophy ── */}
      <section className={s.section}>
        <h2 className={s.h2}>Vibe philosophy</h2>
        <p className={s.p}>
          A "vibe" is a named visual preset that controls the full appearance of
          a component — background, color, border, radius, and shadow — as a
          single cohesive unit. Swapping a vibe changes the entire personality
          of a component without touching layout or behavior.
        </p>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Vibe</th>
              <th>Personality</th>
              <th>Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code className={s.inlineCode}>loob</code></td>
              <td>Clean, neutral, SaaS default</td>
              <td>Primary actions in light interfaces</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>glass</code></td>
              <td>Frosted, floating, translucent</td>
              <td>Hero sections, rich backgrounds</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>neon</code></td>
              <td>Dark, glowing, futuristic</td>
              <td>Dark-mode dashboards, gaming UI</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>soft</code></td>
              <td>Quiet, minimal, calm</td>
              <td>Secondary / destructive flows</td>
            </tr>
            <tr>
              <td><code className={s.inlineCode}>bold</code></td>
              <td>Gradient, loud, high contrast</td>
              <td>CTAs, sign-up, marketing pages</td>
            </tr>
          </tbody>
        </table>
      </section>

      <div className={s.divider} />

      {/* ── Spacing ── */}
      <section className={s.section}>
        <h2 className={s.h2}>Spacing system</h2>
        <p className={s.p}>
          All internal spacing follows an 8px base grid. Every margin, padding,
          and gap value is a multiple of 8.
        </p>
        <div className={ds.spacingRow}>
          {[8, 16, 24, 32, 48, 64].map((n) => (
            <div key={n} className={ds.spacingItem}>
              <div className={ds.spacingBar} style={{ width: `${n}px`, height: '8px' }} />
              <span className={ds.spacingLabel}>{n}px</span>
            </div>
          ))}
        </div>
      </section>

      <div className={s.divider} />

      {/* ── Typography ── */}
      <section className={s.section}>
        <h2 className={s.h2}>Typography</h2>
        <p className={s.p}>
          Fluxaro UI uses the system font stack with Inter as the preferred face.
          All button labels are set at 14px / weight 500.
        </p>
        <div className={s.tokenGrid}>
          <div className={s.token}><div className={s.tokenLabel}>Font</div><div className={s.tokenValue}>Inter, system-ui</div></div>
          <div className={s.token}><div className={s.tokenLabel}>Button size</div><div className={s.tokenValue}>14px</div></div>
          <div className={s.token}><div className={s.tokenLabel}>Weight</div><div className={s.tokenValue}>500 (medium)</div></div>
          <div className={s.token}><div className={s.tokenLabel}>Letter spacing</div><div className={s.tokenValue}>0.01em</div></div>
        </div>
      </section>

      <div className={s.divider} />

      {/* ── Radius ── */}
      <section className={s.section}>
        <h2 className={s.h2}>Radius system</h2>
        <p className={s.p}>
          Border radii are set per-vibe to reinforce personality. Softer vibes
          use larger radii; sharper vibes use tighter ones.
        </p>
        <div className={ds.radiusRow}>
          {[
            { label: 'loob', r: '10px' },
            { label: 'glass', r: '12px' },
            { label: 'neon', r: '8px' },
            { label: 'soft', r: '10px' },
            { label: 'bold', r: '10px' },
          ].map((item) => (
            <div key={item.label} className={ds.radiusItem}>
              <div
                className={ds.radiusBox}
                style={{ borderRadius: item.r }}
              />
              <span className={ds.radiusLabel}>{item.label}</span>
              <span className={ds.radiusValue}>{item.r}</span>
            </div>
          ))}
        </div>
      </section>

      <div className={s.divider} />

      {/* ── Motion ── */}
      <section className={s.section}>
        <h2 className={s.h2}>Motion system</h2>
        <p className={s.p}>
          All interactive states transition at 200ms with an ease curve. This is
          fast enough to feel snappy but slow enough to feel intentional.
          Properties that transition: <code className={s.inlineCode}>background</code>,{' '}
          <code className={s.inlineCode}>color</code>,{' '}
          <code className={s.inlineCode}>box-shadow</code>,{' '}
          <code className={s.inlineCode}>transform</code>,{' '}
          <code className={s.inlineCode}>border-color</code>,{' '}
          <code className={s.inlineCode}>filter</code>.
        </p>
        <div className={s.tokenGrid}>
          <div className={s.token}><div className={s.tokenLabel}>Duration</div><div className={s.tokenValue}>200ms</div></div>
          <div className={s.token}><div className={s.tokenLabel}>Easing</div><div className={s.tokenValue}>ease</div></div>
          <div className={s.token}><div className={s.tokenLabel}>Hover lift</div><div className={s.tokenValue}>translateY(-1px)</div></div>
        </div>
      </section>

      <div className={s.divider} />

      {/* ── Accessing vibes ── */}
      <section className={s.section}>
        <h2 className={s.h2}>Accessing vibe tokens</h2>
        <p className={s.p}>
          The vibe map and button config are exported for advanced consumers —
          design tooling, custom components, or theme introspection.
        </p>
        <CodeBlock
          code={`import { vibes, buttonConfig } from 'fluxaro-ui'
import type { VibeName } from 'fluxaro-ui'

// Read any token
const neonBorder = vibes.neon.base.border      // '1px solid #00f5d4'
const boldBg     = vibes.bold.base.background  // 'linear-gradient(...)'

// Type-safe vibe names
function MyButton({ vibe }: { vibe: VibeName }) {
  const style = vibes[vibe].base
  return <button style={{ ...buttonConfig, ...style }}>...</button>
}`}
        />
      </section>
    </div>
  )
}
