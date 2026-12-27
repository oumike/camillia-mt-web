// The keyboard shortcuts, under First-time setup on the camillia-mt page.
// A shorter version of docs/SHORTCUTS.md in camillia-mt; keep the two in step.
// Pinned to a commit because the file is not on main yet (camillia-mt #202);
// change it to blob/main once that is merged.
const FULL_LIST = 'https://github.com/oumike/camillia-mt/blob/355c55caf3b85e80a0289e1fc657813869f63fbb/docs/SHORTCUTS.md'

// Renders 'Alt+H' as two keycaps, and 'D / N / L' as alternatives.
function Keys({ k }) {
  return k.split(' / ').map((alt, i) => (
    <span key={alt} className="keys-alt">
      {i > 0 && ' or '}
      {alt.split('+').map((part, j) => (
        <span key={part}>{j > 0 && '+'}<kbd className="kbd">{part}</kbd></span>
      ))}
    </span>
  ))
}

function KeyTable({ caption, rows }) {
  return (
    <table className="keys-table">
      <caption>{caption}</caption>
      <thead className="sr-only">
        <tr><th scope="col">Key</th><th scope="col">Action</th></tr>
      </thead>
      <tbody>
        {rows.map(([k, action]) => (
          <tr key={k}>
            <th scope="row"><Keys k={k} /></th>
            <td>{action}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const CHAT = [
  ['H', 'Home dashboard'],
  ['C', 'Channel list'],
  ['F', 'Config'],
  ['D', 'Direct Messages'],
  ['N', 'Nodes'],
  ['L', 'Tools'],
  ['A', 'Channel Actions'],
  ['P', 'Help'],
  ['E', 'Emoji tray'],
  ['Space', 'Write a message, or reply to the selected one'],
  ['Enter', 'Move into the messages; again for Message Actions'],
]

const ANYWHERE = [
  ['Alt+H', 'Home dashboard'],
  ['Alt+C', 'Chat'],
  ['Alt+F', 'Config'],
  ['Alt+D', 'Direct Messages'],
  ['Alt+N', 'Nodes'],
  ['Alt+L', 'Tools'],
  ['Alt+P', 'Help'],
  ['Alt+Backspace', 'Back; discards the draft while writing'],
]

const BOARDS = [
  {
    name: 'LilyGo T-Deck',
    rows: [
      ['J / K', 'Up / down, as does the trackball'],
      ['Hold trackball', 'Sleep or lock the screen (2 seconds)'],
      ['Click trackball', 'Wake the screen'],
      ['Backspace', 'Close'],
    ],
    note: 'The Alt shortcuts need LilyGo keyboard firmware from 2025-06-12 or newer.',
  },
  {
    name: 'LilyGo T-Deck Pro',
    rows: [
      ['J / K', 'Up / down'],
      ['Alt+E / Alt+X', 'Up / down'],
      ['Alt+S / Alt+F', 'Left / right'],
      ['Alt+Q', 'Esc'],
      ['Alt+B', 'Keyboard backlight on or off'],
      ['Backspace', 'Close'],
    ],
    note: 'Alt+F is Right here, so open Config with F on the chat screen.',
  },
  {
    name: 'LilyGo T-Lora Pager',
    rows: [
      ['Wheel', 'Switch channel, or move through the messages'],
      ['Wheel click', 'Move into or out of the messages'],
      ['Symbol+Backspace', 'Home dashboard, from any screen'],
      ['BOOT', 'Tap to sleep or lock the screen, hold 2 seconds to unlock'],
      ['Backspace', 'Close'],
    ],
    note: 'There is no Alt key, and the channel list is always in view.',
  },
  {
    name: 'M5Stack Cardputer',
    rows: [
      ['H', 'Channel list (this board has no Home dashboard)'],
      ['C', 'Config'],
      ['; / .', 'Up / down'],
      [', / /', 'Previous / next channel'],
      ['Alt+H', 'Back to chat'],
      ['Alt+C', 'Config'],
      ['Esc', 'Close'],
    ],
    note: 'There is no Alt+F on this board.',
  },
  {
    name: 'M5Stack CardputerZero',
    rows: [
      ['1', 'Home'],
      ['2', 'Chat'],
      ['3', 'Direct Messages'],
      ['4', 'Nodes'],
      ['5', 'Tools'],
      ['6', 'Config'],
      ['0', 'Help'],
      ['Esc', 'Back; twice for Home, hold 3 seconds to quit'],
    ],
    note: 'The number row replaces the Alt shortcuts and works outside text entry.',
  },
  {
    name: 'Attaky Mesh Deck',
    rows: [
      ['J / K', 'Up / down, as does the d-pad'],
      ['R button', 'Tap to sleep or lock the screen, hold 2 seconds to unlock'],
      ['Backspace', 'Close'],
    ],
  },
  {
    name: 'Elecrow ThinkNode M9',
    rows: [
      ['Messages', 'Chat; again for the channel list'],
      ['Home', 'Home dashboard'],
      ['Below Home', 'Direct Messages'],
      ['Below Back', 'Tools'],
      ['Map', 'Nodes'],
      ['Ctrl', 'Emoji tray while writing'],
      ['Hold d-pad centre', 'Sleep or lock the screen'],
      ['Back', 'Close'],
    ],
    note: 'These buttons work from any screen and replace the Alt shortcuts.',
  },
  {
    name: 'LilyGo T-Display P4 with keyboard',
    rows: [
      ['F1', 'Home'],
      ['F2', 'Chat; again for the channel list'],
      ['F3', 'Direct Messages'],
      ['F4', 'Nodes'],
      ['F5', 'Tools'],
      ['F6', 'Config'],
      ['F7', 'Keyboard light on or off'],
      ['F10', 'Help'],
      ['F11', 'Keyboard light brightness'],
      ['Esc', 'Close'],
    ],
  },
  {
    name: 'Nicolai Electronics Tanmatsu',
    rows: [
      ['F1', 'Home'],
      ['F2', 'Chat and channels'],
      ['F3', 'Direct Messages'],
      ['F4', 'Nodes'],
      ['F5', 'Tools'],
      ['F6', 'Config'],
      ['Fn+Up / Fn+Down', 'Page up / down'],
      ['Fn+Backspace', 'Back'],
      ['Backspace', 'Close'],
    ],
  },
]

export default function KeyboardShortcuts() {
  return (
    <div className="keys" id="shortcuts">
      <h2>Keyboard shortcuts</h2>
      <p className="measure">
        For the boards with a keyboard. Press <kbd className="kbd">P</kbd> on the device to see the main ones there.
      </p>
      <div className="keys-shared">
        <KeyTable caption="On the chat screen" rows={CHAT} />
        <KeyTable caption="From any screen" rows={ANYWHERE} />
      </div>
      <h3>By board</h3>
      <p className="measure">What each board adds or does differently.</p>
      <div className="keys-boards">
        {BOARDS.map(b => (
          <details key={b.name}>
            <summary>{b.name}</summary>
            <KeyTable caption={<span className="sr-only">{b.name}</span>} rows={b.rows} />
            {b.note && <p>{b.note}</p>}
          </details>
        ))}
      </div>
      <p>
        <a href={FULL_LIST} target="_blank" rel="noreferrer">Every shortcut, in full</a>
      </p>
    </div>
  )
}
