import { Link } from 'react-router-dom'
import {
  ButtonLoob,
  ButtonGlass,
  ButtonNeon,
  ButtonSoft,
  ButtonBold,
} from 'fluxaro-ui'
import s from './HomePage.module.css'

const vibes = [
  {
    name: 'ButtonLoob',
    desc: 'Default SaaS clean UI',
    dark: false,
    grad: false,
    render: () => <ButtonLoob>Get started</ButtonLoob>,
  },
  {
    name: 'ButtonGlass',
    desc: 'Glassmorphism',
    dark: true,
    grad: true,
    render: () => <ButtonGlass>Learn more</ButtonGlass>,
  },
  {
    name: 'ButtonNeon',
    desc: 'Cyber / futuristic',
    dark: true,
    grad: false,
    render: () => <ButtonNeon>Launch app</ButtonNeon>,
  },
  {
    name: 'ButtonSoft',
    desc: 'Minimal outline',
    dark: false,
    grad: false,
    render: () => <ButtonSoft>Cancel</ButtonSoft>,
  },
  {
    name: 'ButtonBold',
    desc: 'CTA / marketing',
    dark: false,
    grad: false,
    render: () => <ButtonBold>Start free trial</ButtonBold>,
  },
]

export function HomePage() {
  return (
    <div className={s.page}>
      {/* Topbar */}
      <header className={s.topbar}>
        <span className={s.brand}>Fluxaro UI</span>
        <nav className={s.topbarLinks}>
          <Link to="/installation" className={s.topbarLink}>Docs</Link>
          <Link to="/components" className={s.topbarLink}>Components</Link>
          <Link to="/design-system" className={s.topbarLink}>Design System</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className={s.hero}>
        <div className={s.heroBadge}>✦ Open Source · MIT License</div>
        <h1 className={s.heroTitle}>Fluxaro UI</h1>
        <p className={s.heroSubtitle}>
          A modern vibe-based React UI system. Five distinct styles, one consistent API.
        </p>
        <div className={s.heroCtas}>
          <Link to="/installation" className={s.ctaPrimary}>Get Started</Link>
          <Link to="/components" className={s.ctaSecondary}>View Components</Link>
        </div>
      </section>

      {/* Install strip */}
      <div className={s.installStrip}>
        <p className={s.installLabel}>Get started in seconds</p>
        <div className={s.installCode}>
          <span style={{ color: '#888' }}>$</span>
          <span>npm install fluxaro-ui</span>
        </div>
      </div>

      {/* Button preview grid */}
      <section className={s.previewSection} style={{ paddingTop: '64px' }}>
        <p className={s.sectionLabel}>All 5 vibes</p>
        <div className={s.grid}>
          {vibes.map((v) => (
            <div
              key={v.name}
              className={[
                s.card,
                v.grad ? s.cardGrad : v.dark ? s.cardDark : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <div className={s.cardMeta}>
                <span className={[s.cardName, v.dark || v.grad ? s.cardNameLight : ''].filter(Boolean).join(' ')}>
                  {v.name}
                </span>
                <span className={s.cardDesc}>{v.desc}</span>
              </div>
              <div className={[s.cardPreview, v.dark || v.grad ? s.cardPreviewDark : ''].filter(Boolean).join(' ')}>
                {v.render()}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={s.footer}>
        <span className={s.footerText}>Fluxaro UI · v0.1.1 · MIT</span>
        <div className={s.footerLinks}>
          <Link to="/installation" className={s.footerLink}>Docs</Link>
          <Link to="/components" className={s.footerLink}>Components</Link>
        </div>
      </footer>
    </div>
  )
}
