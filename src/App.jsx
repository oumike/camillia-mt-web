import { useEffect, useState } from 'react'
import { THEMES, applyTheme, isDarkOnly } from './themes.js'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Devices from './components/Devices.jsx'
import Screenshots from './components/Screenshots.jsx'
import ThemeRail from './components/ThemeRail.jsx'
import Flasher from './components/Flasher.jsx'
import Docs from './components/Docs.jsx'
import KeyboardShortcuts from './components/KeyboardShortcuts.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import AI from './components/AI.jsx'
import CsPage from './components/CsPage.jsx'
import McPage from './components/McPage.jsx'
import { DEVICES } from './devices.js'
import { MT_FIRMWARE } from './firmware.js'
import { withBase } from './basePath'
import { CAN_FLASH } from './platform.js'
import { DEFAULT_CHAT_STYLE } from './components/ChatStyleToggle.jsx'

const STORAGE_KEY = 'camillia-theme'

// Three pages on one bundle: <base>/cs/ is the chat server's, <base>/mc/ is
// Camillia for MeshCore's, anything else is camillia-mt's. nginx and Vite already answer every unknown path with
// index.html, so the page is picked from the URL here rather than by a router.
function currentPage() {
  if (typeof window === 'undefined') return 'mt'
  const base = import.meta.env.BASE_URL || '/'
  const path = window.location.pathname
  const rel = path.startsWith(base) ? path.slice(base.length) : path.replace(/^\//, '')
  if (/^cs(\/|$)/.test(rel)) return 'cs'
  if (/^mc(\/|$)/.test(rel)) return 'mc'
  return 'mt'
}

const TITLES = {
  mt: 'Camillia for Meshtastic',
  cs: 'Camillia Chat Server',
  mc: 'Camillia for MeshCore',
}

function loadInitial() {
  if (typeof window === 'undefined') return { id: 'camellia', mode: 'dark' }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (THEMES.find(t => t.id === parsed.id)) return parsed
    }
  } catch {}
  return { id: 'camellia', mode: 'dark' }
}

export default function App() {
  const [theme, setTheme] = useState(loadInitial)
  const [page] = useState(currentPage)
  const [chatStyle, setChatStyle] = useState(DEFAULT_CHAT_STYLE)

  useEffect(() => {
    document.title = TITLES[page]
    // The MeshCore firmware's flower is light blue; the others share the pink one.
    if (page === 'mc') {
      document.querySelector('link[rel="icon"]')?.setAttribute('href', withBase('/favicon-mc.svg'))
    }
  }, [page])

  useEffect(() => {
    applyTheme(document.documentElement, theme.id, theme.mode)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(theme)) } catch {}
  }, [theme])

  // Dark-only themes keep the stored preference but always render dark, so
  // switching back to a two-mode theme restores what the user last chose.
  const modeLocked = isDarkOnly(theme.id)
  const mode = modeLocked ? 'dark' : theme.mode
  const setMode = next => setTheme(t => ({ ...t, mode: next }))

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav page={page} mode={mode} modeLocked={modeLocked} onModeChange={setMode} />
      {page === 'cs' ? (
        <main id="main">
          <CsPage />
        </main>
      ) : page === 'mc' ? (
        <main id="main">
          <McPage
            theme={theme}
            mode={mode}
            modeLocked={modeLocked}
            onModeChange={setMode}
            onThemeChange={setTheme}
          />
        </main>
      ) : (
        <main id="main">
          <Hero chatStyle={chatStyle} onChatStyleChange={setChatStyle} />
          <Features />
          <Devices
            devices={DEVICES}
            title="Supported boards"
            intro={CAN_FLASH
              ? 'Every profile below is built from the same source tree. Pick your board in the flasher and it writes the matching build.'
              : 'Every profile below is built from the same source tree. Open this page on a desktop browser to flash one.'}
          />
          <Screenshots chatStyle={chatStyle} onChatStyleChange={setChatStyle} />
          <ThemeRail
            theme={theme}
            mode={mode}
            modeLocked={modeLocked}
            onModeChange={setMode}
            onThemeChange={setTheme}
          />
          {CAN_FLASH && <Flasher product={MT_FIRMWARE} devices={DEVICES} debugReport customize />}
          <Docs>
            <KeyboardShortcuts />
          </Docs>
          <AI />
        </main>
      )}
      {page === 'cs' ? (
        <Footer mark="Camillia Chat Server" repo="oumike/camillia-chat-server" />
      ) : page === 'mc' ? (
        <Footer mark="Camillia for MeshCore, GPLv3" repo="oumike/camillia-mc" />
      ) : (
        <Footer mark="Camillia for Meshtastic, GPLv3" repo="oumike/camillia-mt" />
      )}
    </>
  )
}
