export const MT_STEPS = [
  {
    title: 'Join the setup network',
    body: <>After the first boot the device hosts a Wi-Fi access point called <span className="kbd">camillia-mt</span>. Connect to it from a phone or laptop.</>,
  },
  {
    title: 'Open the config page',
    body: <>Go to <a href="http://192.168.4.1">192.168.4.1</a>. The device serves the page itself, so you do not need an internet connection.</>,
  },
  {
    title: 'Set identity, region, and keys',
    body: <>Choose a node name, pick the LoRa region for where you are, and enter your channel keys. Everything persists across reboots.</>,
  },
]

// `children` goes under the steps, inside the same section.
export default function Docs({ steps = MT_STEPS, title = 'First-time setup', children }) {
  return (
    <section id="docs" className="band">
      <div className="container">
        <h2>{title}</h2>
        <ol className="steps" role="list">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-n">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        {children}
      </div>
    </section>
  )
}
