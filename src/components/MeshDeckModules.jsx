// The Attaky Mesh Deck takes swappable LoRa modules. The firmware finds the
// Junior or a Pager on its own; only the 1W needs telling which Pager it is.
// Mirrors the "LoRa Module" section of docs/USE.md in camillia-mt.
const ITEMS = [
  {
    title: 'Detected at boot',
    body: <>Fit the <strong>LoRa Junior</strong>, <strong>LoRa Pager</strong> or <strong>LoRa Pager 1W</strong> and turn the device on. Camillia finds which kind is fitted by itself. A Pager also turns on its buzzer (alert sounds and the splash melody), its vibration motor (the <strong>Vibration</strong> setting) and its microSD slot.</>,
  },
  {
    title: 'Pager 1W: set LoRa Module',
    body: <>The two Pagers look the same to the device, so on a 1W go to Config › Radio &amp; Identity and set <strong>LoRa Module</strong> to <strong>Pager 1W</strong>, or set it under LoRa Radio in Web Config. The 1W adds an amplifier of about 8 dB, and with this set every TX power reads as the power leaving the antenna, up to 30 dBm.</>,
  },
  {
    title: 'Pager 1W: High Power',
    body: <><strong>High Power</strong> appears once LoRa Module is Pager 1W. On, the default, allows the full 30 dBm. Off holds the 1W to the standard Pager’s 22 dBm for longer battery life and less heat: the TX power list stops at 22 dBm and a higher setting comes down to it. Web Config has the same choice, and config exports carry it as <span className="kbd">pagerHighPower</span>.</>,
  },
  {
    title: 'microSD on a Pager',
    body: <>Insert the card before turning the device on: it is only checked at boot. With a card in, files and config exports go to the card and the node archive is available. Without one, the internal storage is used.</>,
  },
  {
    title: 'If the radio stops answering',
    body: <>The card shares the radio’s connection, and some microSD cards don’t let go of it. With one of those inserted the chat shows <span className="kbd">this microSD card blocks the radio, remove it</span>. Use a different card. One that works in another device can still fail here.</>,
  },
]

export default function MeshDeckModules() {
  return (
    <section id="mesh-deck-modules">
      <div className="container">
        <h2>Mesh Deck LoRa modules</h2>
        <p className="measure">The Attaky Mesh Deck takes the LoRa Junior, LoRa Pager or LoRa Pager 1W expansion.</p>
        <div className="feature-grid">
          {ITEMS.map(i => (
            <div className="feature" key={i.title}>
              <h3>{i.title}</h3>
              <p>{i.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
