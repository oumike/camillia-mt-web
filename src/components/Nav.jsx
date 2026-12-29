import { useEffect } from 'react'
import { withBase } from '../basePath'
import ModeToggle from './ModeToggle.jsx'
import { CAN_FLASH } from '../platform.js'

// The device navigates by single keypress, so the site does too. `key` is both
// the shortcut and the bracketed letter shown in the link, exactly like the
// firmware's footer legend.
const SECTIONS = {
  mt: [
    { key: 'd', label: 'evices',     href: '#devices' },
    { key: 's', label: 'creenshots', href: '#screenshots' },
    { key: 't', label: 'hemes',      href: '#themes' },
    { key: 'f', label: 'lash',       href: '#flash' },
  ],
  cs: [
    { key: 'd', label: 'evices',     href: '#devices' },
    { key: 'f', label: 'lash',       href: '#flash' },
  ],
  mc: [
    { key: 'd', label: 'evices',     href: '#devices' },
    { key: 's', label: 'creenshots', href: '#screenshots' },
    { key: 't', label: 'hemes',      href: '#themes' },
    { key: 'f', label: 'lash',       href: '#flash' },
  ],
}

// No flasher on iOS (see platform.js), so no shortcut to it either.
if (!CAN_FLASH) {
  for (const page of Object.keys(SECTIONS)) {
    SECTIONS[page] = SECTIONS[page].filter(l => l.href !== '#flash')
  }
}

const REPOS = {
  mt: 'oumike/camillia-mt',
  cs: 'oumike/camillia-chat-server',
  mc: 'oumike/camillia-mc',
}

function externalLinks(repo) {
  return [
    { label: 'Releases', href: `https://github.com/${repo}/releases` },
  ]
}

// One tab per product, each a plain link to its page (a full load: the two
// pages share nothing but the theme, which lives in localStorage). On its own
// page a brand scrolls back to the top instead.
const BRANDS = [
  { page: 'mt', lead: 'Camillia for ', name: 'Meshtastic', path: '/' },
  { page: 'mc', lead: 'Camillia for ', name: 'MeshCore', path: '/mc/' },
  { page: 'cs', lead: 'Camillia ', name: 'Chat Server', path: '/cs/' },
]

function isTypingTarget(el) {
  if (!el) return false
  if (el.isContentEditable) return true
  return ['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName)
}

export default function Nav({ page, mode, modeLocked, onModeChange }) {
  const links = SECTIONS[page]
  const external = externalLinks(REPOS[page])

  useEffect(() => {
    const onKeyDown = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (isTypingTarget(e.target)) return
      if (document.querySelector('[role="dialog"]')) return
      const hit = links.find(l => l.key === e.key.toLowerCase())
      if (!hit) return
      const target = document.querySelector(hit.href)
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [links])

  return (
    <header className="nav">
      <div className="nav-top">
        <div className="nav-inner nav-top-inner">
          <img className="brand-mark" src={withBase(page === 'mc' ? '/favicon-mc.svg' : '/favicon.svg')} alt="" width="28" height="28" />
          <nav className="brands" aria-label="Products">
            {BRANDS.map(b => (
              <a
                key={b.page}
                href={b.page === page ? '#top' : withBase(b.path)}
                className="brand"
                aria-current={b.page === page ? 'page' : undefined}
              >
                <span className="brand-lead">{b.lead}</span>{b.name}
              </a>
            ))}
          </nav>
          <ModeToggle mode={mode} locked={modeLocked} onChange={onModeChange} size="sm" />
        </div>
      </div>

      <nav className="nav-sub" aria-label="Sections">
        <div className="nav-inner nav-sub-inner">
          <ul role="list">
            {links.map(l => (
              <li key={l.key}>
                <a href={l.href}>
                  (<b>{l.key.toUpperCase()}</b>){l.label}
                </a>
              </li>
            ))}
          </ul>
          <ul role="list" className="nav-external">
            {external.map(l => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
