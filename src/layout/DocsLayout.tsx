import { Outlet, NavLink } from 'react-router-dom'
import s from './DocsLayout.module.css'

interface NavLink {
  to: string
  label: string
  exact?: boolean
  sub?: boolean
}

const nav: { label: string; links: NavLink[] }[] = [
  {
    label: 'Getting Started',
    links: [
      { to: '/installation', label: 'Installation' },
      { to: '/usage', label: 'Usage' },
    ],
  },
  {
    label: 'Components',
    links: [
      { to: '/components', label: 'Overview', exact: true },
      { to: '/components#loob', label: 'ButtonLoob', sub: true },
      { to: '/components#glass', label: 'ButtonGlass', sub: true },
      { to: '/components#neon', label: 'ButtonNeon', sub: true },
      { to: '/components#soft', label: 'ButtonSoft', sub: true },
      { to: '/components#bold', label: 'ButtonBold', sub: true },
    ],
  },
  {
    label: 'Design',
    links: [
      { to: '/design-system', label: 'Design System' },
    ],
  },
]

export function DocsLayout() {
  return (
    <div className={s.shell}>
      <aside className={s.sidebar}>
        <div className={s.logo}>
          <span className={s.logoName}>Fluxaro UI</span>
          <span className={s.logoVersion}>v0.1.1</span>
        </div>

        {nav.map((group) => (
          <div key={group.label} className={s.navGroup}>
            <p className={s.navGroupLabel}>{group.label}</p>
            {group.links.map((link) => (
              <NavLink
                key={link.to + link.label}
                to={link.to}
                end={link.exact}
                className={({ isActive }) =>
                  [
                    s.navLink,
                    link.sub ? s.navLinkSub : '',
                    isActive ? s.navLinkActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        ))}
      </aside>

      <main className={s.content}>
        <Outlet />
      </main>
    </div>
  )
}
