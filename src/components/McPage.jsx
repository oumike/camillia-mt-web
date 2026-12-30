import Devices from './Devices.jsx'
import Screenshots from './Screenshots.jsx'
import ThemeRail from './ThemeRail.jsx'
import Flasher from './Flasher.jsx'
import Docs from './Docs.jsx'
import { withBase } from '../basePath'
import { MC_DEVICES } from '../devices.js'
import { MC_FIRMWARE } from '../firmware.js'
import { CAN_FLASH } from '../platform.js'

// Camillia for MeshCore's page. Facts come from camillia-mc's code and its
// docs/USE.md; keep them in step when the firmware changes.

const shot = name => withBase(`/screenshots/mc/${name}.png`)

function McHero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>Camillia for MeshCore</h1>
          <p className="lede">
            The Camillia interface on the MeshCore network. Channels, direct
            messages, repeaters and rooms on a handheld, and it still pairs with
            the MeshCore phone app.
          </p>
          <div className="hero-actions">
            {CAN_FLASH && <a className="btn" href="#flash">Flash from your browser</a>}
            <a className={CAN_FLASH ? 'btn btn-ghost' : 'btn'} href={`https://github.com/${MC_FIRMWARE.repo}`}
               target="_blank" rel="noreferrer">View source on GitHub</a>
          </div>
        </div>

        <figure className="hero-screen">
          <img
            src={shot('channel')}
            alt="A MeshCore channel on Camillia: messages with sender names and times, and a repeat count on a sent message."
            width="320"
            height="240"
          />
          <figcaption>A channel on the T-Deck Plus, at its native 320 × 240.</figcaption>
        </figure>
      </div>
    </section>
  )
}

const FEATURES = [
  { title: 'MeshCore, unchanged', body: 'Talks to stock MeshCore nodes, repeaters and room servers.' },
  { title: 'Phone app companion', body: 'Pair the MeshCore app over Bluetooth or USB and use the device as its radio.' },
  { title: 'Repeats heard', body: 'See how many repeaters passed on each message you sent, and which ones.' },
  { title: 'Repeaters and rooms', body: 'Log in, send admin commands, and post to rooms from the device.' },
  { title: 'Tools', body: 'Channel utilization, signal history, and discovery of the nodes in range.' },
  { title: 'Web config', body: 'Settings, live traffic, chat and nodes in a browser, served by the device.' },
]

function McFeatures() {
  return (
    <section id="features">
      <div className="container">
        <h2>Features</h2>
        <div className="feature-grid">
          {FEATURES.map(f => (
            <div className="feature" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const LEAD = [
  { src: shot('channel'),  title: 'Channels',  caption: 'Public, hashtag and private channels, with a repeat count on what you send.' },
  { src: shot('home'),     title: 'Home',      caption: 'Everything one key or tap away.' },
  { src: shot('contacts'), title: 'Contacts',  caption: 'Companions, repeaters, rooms and sensors.' },
]

const REST = [
  { src: shot('contact'),   title: 'Contact info', caption: 'Type, key, route and last heard, with actions a key away.' },
  { src: shot('dm'),        title: 'Direct messages', caption: 'One-to-one, delivered and acknowledged end to end.' },
  { src: shot('compose'),   title: 'Compose',      caption: 'Enter sends. Emoji and symbols one key away.' },
  { src: shot('repeats'),   title: 'Repeats heard', caption: 'Which repeaters carried your message.' },
  { src: shot('tools'),     title: 'Tools',        caption: 'Channel use, Signal, Discovery and Live.' },
  { src: shot('settings'),  title: 'Settings',     caption: 'Radio, identity, Bluetooth, Wi-Fi and display.' },
]

const STEPS = [
  {
    title: 'Flash it',
    body: <>Use the flasher below, or write the release’s <span className="kbd">.bin</span> with bmorcelli’s Launcher.</>,
  },
  {
    title: 'Name your node and pick a radio preset',
    body: <>Open <span className="kbd">Settings</span> and set the name and the preset your local mesh uses.</>,
  },
  {
    title: 'Send an advert',
    body: <>Press <span className="kbd">Advert</span> on the home screen so nodes nearby add you.</>,
  },
]

const WADAMESH = 'https://github.com/ALLFATHER-BV/wadamesh'

function McThanks() {
  return (
    <section id="thanks">
      <div className="container">
        <h2>A big thank you to wadamesh</h2>
        <div className="measure">
          <p>
            Thank you to the{' '}
            <a href={WADAMESH} target="_blank" rel="noreferrer">wadamesh</a>{' '}
            project, the touchscreen firmware for MeshCore, and to everyone who
            works on it. wadamesh showed the way: much of Camillia’s MeshCore
            and radio support builds on its open source work.
          </p>
          <p>
            <a className="btn" href={WADAMESH} target="_blank" rel="noreferrer">Visit wadamesh on GitHub</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default function McPage({ theme, mode, modeLocked, onModeChange, onThemeChange }) {
  return (
    <>
      <McHero />
      <McFeatures />
      <Devices
        devices={MC_DEVICES}
        title="Supported boards"
        intro={`Each of these has been verified on real hardware, unless it says otherwise.${CAN_FLASH ? ' Pick yours in the flasher.' : ''}`}
      />
      <Screenshots
        lead={LEAD}
        rest={REST}
        intro="Captured from a T-Deck Plus. Names and messages are made up."
      />
      <ThemeRail
        theme={theme}
        mode={mode}
        modeLocked={modeLocked}
        onModeChange={onModeChange}
        onThemeChange={onThemeChange}
        intro="The same thirteen palettes as Camillia for Meshtastic, each in dark and light. Pick one to preview it here."
      />
      {CAN_FLASH && <Flasher product={MC_FIRMWARE} devices={MC_DEVICES} />}
      <Docs steps={STEPS} title="First steps" />
      <McThanks />
    </>
  )
}
