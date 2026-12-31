// Single source of truth for hardware targets. Used by both the Devices section
// (info display) and the Flasher (manifest selection).
import { withBase } from './basePath'

export const DEVICES = [
  {
    env: 'tdeck',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-deck-portable-microcontroller-programmer-lora-915-mhz-h642' },
    name: 'LilyGo T-Deck',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 2.8″ 320×240 display, QWERTY keyboard, trackball, L76K GPS, microSD.',
    link: 'https://www.lilygo.cc/products/t-deck',
    image: withBase('/devices/tdeck.png'),
  },
  {
    env: 'tdeck-pro',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-deck-pro-a7682e-4g-us-915-mhz' },
    name: 'LilyGo T-Deck Pro',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 3.1″ 240×320 e-paper with touch, 35-key QWERTY, GPS, microSD, vibration motor.',
    link: 'https://lilygo.cc/products/t-deck-pro',
    image: withBase('/devices/tdeck-pro.jpg'),
  },
  {
    env: 'tlora-pager-tft',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-lora-pager-us-915-mhz-lora-esp32-s3-handheld-aiot-programmable-development-device-k257-01' },
    name: 'LilyGo T-Lora Pager TFT',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 480×222 TFT, QWERTY keyboard, roller wheel, GPS, microSD.',
    link: 'https://lilygo.cc/products/t-lora-pager',
    image: withBase('/devices/tlora-pager-tft.png'),
  },
  {
    env: 'cardputer-cap',
    buy: { seller: 'M5Stack', href: 'https://shop.m5stack.com/products/m5stack-cardputer-adv-version-esp32-s3' },
    name: 'M5Stack Cardputer-Adv + Cap LoRa-1262',
    chip: 'ESP32-S3',
    desc: 'Compact keyboard computer with a 240×135 display and microSD, paired with the Cap LoRa-1262 module (SX1262 + GPS). Cardputer-Adv only: the original Cardputer is not supported.',
    link: 'https://docs.m5stack.com/en/core/Cardputer-Adv',
    image: withBase('/devices/cardputer-cap.png'),
  },
  {
    // Runs Debian, so Camillia is a launcher app here, not a flashed image:
    // the release asset is an arm64 .deb and the M5Stack CardputerZero App
    // Store carries it too. `linux` makes the flasher offer those instead of
    // Flash. Photo is M5Stack's.
    env: 'cardputer-zero',
    buy: { seller: 'M5Stack', href: 'https://shop.m5stack.com/pages/m5-cardputerzero' },
    name: 'M5Stack CardputerZero + Cap LoRa-1262',
    chip: 'Linux',
    desc: 'Raspberry Pi CM0 running Debian, 320×170 display, QWERTY keyboard, with the Cap LoRa-1262 (SX1262 + GPS). Camillia is an app in its launcher; install it from the CardputerZero App Store. On the Pi desktop it runs as a native GTK app, camillia-gtk.',
    link: 'https://shop.m5stack.com/pages/m5-cardputerzero',
    image: withBase('/devices/cardputer-zero.png'),
    linux: true,
    store: { name: 'CardputerZero App Store', shareCode: 'CMLA' },
  },
  {
    env: 'heltec-v4',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/heltec-wifi-lora-32v4-esp32s3-sx1262-lora-node-meshtastic-lorawan' },
    name: 'Heltec WiFi LoRa 32 V4 + TFT',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa on the expansion kit with a 320×240 touch TFT and GPS. Landscape or portrait.',
    link: 'https://heltec.org/',
    image: withBase('/devices/heltec-v4-expansion-kit.png'),
  },
  {
    // The V4-R8 pairs a different mainboard with a different carrier, so it is a
    // separate target rather than a V4 variant: octal PSRAM takes GPIO33-37 out
    // of circulation and the Expansion Kit V2 rewires display, touch, SD and
    // buzzer. See src/hal/hw_heltec_r8.h in the firmware tree.
    //
    // No V4-R8 product photo yet, so the artwork falls back to the V4
    // expansion-kit shot.
    env: 'heltec-r8',
    buy: { seller: 'Heltec', href: 'https://heltec.org/project/v4-r8-ex/' },
    name: 'Heltec WiFi LoRa 32 V4-R8 + TFT',
    chip: 'ESP32-S3',
    desc: 'V4-R8 mainboard (8 MB PSRAM) on the Expansion Kit V2: 2.8″ 320×240 touch TFT, GPS, microSD. Landscape or portrait.',
    link: 'https://heltec.org/project/v4-r8-ex/',
    image: withBase('/devices/heltec-v4-expansion-kit.png'),
  },
  {
    env: 'mesh-deck',
    buy: { seller: 'Attaky', href: 'https://shop.attaky.com/' },
    name: 'Attaky Mesh Deck/Pager',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 320×240 touch display, 48-key QWERTY, D-pad, GPS.',
    link: 'https://shop.attaky.com/',
    image: withBase('/devices/mesh-deck.jpg'),
    // Shown under the flasher when this board is picked; `id` names the modal
    // it opens (Flasher.jsx DOCS).
    docs: { lead: 'Fitting a LoRa Pager or Pager 1W?', label: 'Mesh Deck LoRa Modules', id: 'mesh-deck-modules' },
  },
  {
    env: 'm9',
    buy: { seller: 'Elecrow', href: 'https://www.elecrow.com/thinknode-m9-meshcore-communication-terminal-with-full-keyboard-2-4inch-lcd-esp32-s3-lr1110-gps-2300mah.html' },
    name: 'Elecrow ThinkNode M9',
    chip: 'ESP32-S3',
    desc: 'LR1110 LoRa, 2.4″ 320×240 display, 37-key QWERTY with D-pad and shortcut buttons, GPS, microSD, 2300 mAh battery.',
    link: 'https://www.elecrow.com/thinknode-m9-meshcore-communication-terminal-with-full-keyboard-2-4inch-lcd-esp32-s3-lr1110-gps-2300mah.html',
    image: withBase('/devices/m9.jpg'),
  },
  {
    // Shipped under the codename `square` while the hardware was unreleased;
    // Seeed sells it as the Wio Tracker L2 Pro.
    env: 'wio-tracker-l2',
    buy: { seller: 'Seeed Studio', href: 'https://www.seeedstudio.com/Wio-Tracker-L2-Pro-for-Meshtastic-p-0000.html' },
    name: 'Seeed Wio Tracker L2',
    link: 'https://www.seeedstudio.com/Wio-Tracker-L2-Pro-for-Meshtastic-p-0000.html',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 320×240 touch panel, GNSS, audio, microSD.',
    image: withBase('/devices/wio-tracker-l2.jpg'),
  },
  {
    // Sold by Muzi Works as a Meshtastic bundle with the SX1262 module in the
    // J8/J9 slot.
    env: 'crowpanel-35',
    buy: { seller: 'Muzi Works', href: 'https://muzi.works/products/elecrow-crowpanel-advance-3-5' },
    name: 'Elecrow CrowPanel Advance 3.5',
    link: 'https://muzi.works/products/elecrow-crowpanel-advance-3-5',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa module, 3.5″ 480×320 IPS touch panel, optional UART GPS. Landscape or portrait.',
    image: withBase('/devices/crowpanel-35.jpg'),
  },
  {
    // Not just a bigger 3.5″: an 800×480 RGB panel, different module-slot pins,
    // and a function DIP switch that hands the slot's GPIOs to the radio, the
    // SD card, or the speaker/mic, one at a time. The release build is for the
    // V1.2/V1.3 boards Elecrow sells now. See src/hal/hw_crowpanel_50.h in the
    // firmware tree.
    //
    // There's no Meshtastic edition of the 5.0 (Elecrow's page says so); the
    // radio is the SX1262 (LoRa) add-on module offered on the same listing.
    env: 'crowpanel-50',
    buy: { seller: 'Elecrow', href: 'https://www.elecrow.com/crowpanel-advance-5-0-hmi-esp32-ai-display-800x480-ips-artificial-intelligent-touch-screen.html' },
    name: 'Elecrow CrowPanel Advance 5.0',
    link: 'https://www.elecrow.com/crowpanel-advance-5-0-hmi-esp32-ai-display-800x480-ips-artificial-intelligent-touch-screen.html',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa add-on module, 5″ 800×480 IPS touch panel. Landscape or portrait. For V1.2/V1.3 boards, with the function DIP switch set to the wireless module.',
    image: withBase('/devices/crowpanel-50.jpg'),
  },
  {
    env: 'p4-amoled-sx1262',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-display-p4' },
    name: 'LilyGo T-Display P4 AMOLED + SX1262',
    chip: 'ESP32-P4',
    desc: 'SX1262 LoRa, 4.1″ 568×1232 AMOLED touch, L76K GNSS, microSD, optional clip-on 68-key keyboard.',
    link: 'https://lilygo.cc/products/t-display-p4',
    image: withBase('/devices/tdisplay-p4.png'),
  },
  {
    env: 'p4-amoled-lr2021',
    name: 'LilyGo T-Display P4 AMOLED + LR2021',
    chip: 'ESP32-P4',
    desc: 'LR2021 LoRa, 4.1″ 568×1232 AMOLED touch, L76K GNSS, microSD, optional clip-on 68-key keyboard.',
    link: 'https://lilygo.cc/products/t-display-p4',
    image: withBase('/devices/tdisplay-p4.png'),
  },
  {
    // LoRa runs through the on-board ESP32-C6, which keeps its factory
    // firmware. Flashing replaces the badge.team launcher; tanmatsu.cloud puts
    // it back. See src/hal/hw_tanmatsu.h in the firmware tree.
    env: 'tanmatsu',
    buy: { seller: 'Nicolai Electronics', href: 'https://shop.nicolaielectronics.nl/' },
    name: 'Nicolai Electronics Tanmatsu',
    chip: 'ESP32-P4',
    desc: 'SX1262 LoRa via the ESP32-C6, 3.92″ 800×480 IPS display, full QWERTY keyboard, speaker, status LEDs, microSD.',
    link: 'https://shop.nicolaielectronics.nl/',
    image: withBase('/devices/tanmatsu.jpg'),
  },
]

// Photo, product link and seller of a camillia-mt target, for chat-server
// entries that run on the same hardware.
function mtInfo(env) {
  const { buy, link, image } = DEVICES.find((d) => d.env === env)
  return { buy, link, image }
}

// camillia-chat-server's targets (its platformio.ini). `env` is both the build
// and the release asset name, so it must match exactly. The serial-test env is
// a bench build and is never released.
export const CS_DEVICES = [
  {
    // Linux launcher app, not a flashed image: the release asset is an arm64
    // .deb and the CardputerZero App Store carries it too.
    env: 'cardputer-zero',
    buy: { seller: 'M5Stack', href: 'https://shop.m5stack.com/pages/m5-cardputerzero' },
    name: 'M5Stack CardputerZero + Cap LoRa-1262',
    chip: 'Linux',
    desc: 'Raspberry Pi CM0 running Debian, with the Cap LoRa-1262 (SX1262). The server is an app in its launcher; the keypad turns the status pages and the web config listens on port 18766.',
    link: 'https://shop.m5stack.com/pages/m5-cardputerzero',
    image: withBase('/devices/cardputer-zero.png'),
    linux: true,
    store: { name: 'CardputerZero App Store', shareCode: 'CMCS' },
  },
  {
    env: 'heltec-v4',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/heltec-wifi-lora-32v4-esp32s3-sx1262-lora-node-meshtastic-lorawan' },
    name: 'Heltec WiFi LoRa 32 V4',
    chip: 'ESP32-S3',
    desc: 'The bare board: SX1262 LoRa, 2 MB PSRAM, 16 MB flash. Status on the built-in 128×64 OLED.',
    link: 'https://heltec.org/project/wifi-lora-32-v4/',
    image: withBase('/devices/heltec-v4.png'),
  },
  {
    env: 'heltec-v4-expansion',
    name: 'Heltec WiFi LoRa 32 V4 + TFT',
    chip: 'ESP32-S3',
    desc: 'The same board on the expansion kit. Health, message feed, and activity pages on the 320×240 touch TFT.',
    link: 'https://heltec.org/',
    image: withBase('/devices/heltec-v4-expansion-kit.png'),
  },
  {
    // Untested on hardware: pins come from camillia-mt's hw_heltec_r8.h. No
    // V4-R8 photo yet, so it borrows the V4 expansion-kit shot.
    env: 'heltec-v4-r8',
    buy: { seller: 'Heltec', href: 'https://heltec.org/project/v4-r8-ex/' },
    name: 'Heltec WiFi LoRa 32 V4-R8 + TFT',
    chip: 'ESP32-S3',
    desc: 'The V4-R8 (8 MB PSRAM) on the Expansion Kit V2. The same health, message feed, and activity pages on the 320×240 touch TFT.',
    link: 'https://heltec.org/project/v4-r8-ex/',
    image: withBase('/devices/heltec-v4-expansion-kit.png'),
  },
  {
    ...mtInfo('wio-tracker-l2'),
    env: 'wio-tracker-l2',
    name: 'Seeed Wio Tracker L2',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa with a 320×240 touch panel. The same health, message feed, and activity pages; the Wake button also turns the page.',
  },
  // The rest share hardware (and so photos, links and sellers) with
  // camillia-mt's targets above. All are untested on hardware except the
  // Mesh Deck.
  {
    ...mtInfo('tdeck'),
    env: 'tdeck',
    name: 'LilyGo T-Deck',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa. Health, message feed, and activity pages on the 320×240 touch display.',
  },
  {
    ...mtInfo('tdeck-pro'),
    env: 'tdeck-pro',
    name: 'LilyGo T-Deck Pro',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa. A plain status page on the e-paper, redrawn at most once a minute.',
  },
  {
    ...mtInfo('tlora-pager-tft'),
    env: 'tlora-pager-tft',
    name: 'LilyGo T-Lora Pager TFT',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa. The status pages on the 480×222 TFT; the roller wheel’s button turns the page.',
  },
  {
    ...mtInfo('mesh-deck'),
    env: 'mesh-deck',
    name: 'Attaky Mesh Deck',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa. Health, message feed, and activity pages on the 320×240 touch display.',
  },
  {
    ...mtInfo('m9'),
    env: 'm9',
    name: 'Elecrow ThinkNode M9',
    chip: 'ESP32-S3',
    desc: 'LR1110 LoRa. Health, message feed, and activity pages on the 2.4″ 320×240 display.',
  },
  {
    ...mtInfo('crowpanel-35'),
    env: 'crowpanel-35',
    name: 'Elecrow CrowPanel Advance 3.5',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa module. Larger status pages on the 3.5″ 480×320 touch panel.',
  },
  {
    ...mtInfo('crowpanel-50'),
    env: 'crowpanel-50',
    name: 'Elecrow CrowPanel Advance 5.0',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa module. Three columns of channels on the 5″ 800×480 touch panel.',
  },
  {
    ...mtInfo('p4-amoled-sx1262'),
    env: 'p4-amoled-sx1262',
    name: 'LilyGo T-Display P4 AMOLED + SX1262',
    chip: 'ESP32-P4',
    desc: 'SX1262 LoRa. The status pages on the 4.1″ AMOLED touch screen; WiFi through its ESP32-C6.',
  },
  {
    ...mtInfo('p4-amoled-lr2021'),
    env: 'p4-amoled-lr2021',
    name: 'LilyGo T-Display P4 AMOLED + LR2021',
    chip: 'ESP32-P4',
    desc: 'LR2021 LoRa. The status pages on the 4.1″ AMOLED touch screen; WiFi through its ESP32-C6.',
  },
]

// camillia-mc's RELEASE_ENVS, tested on hardware unless `desc` says not. `env` is the release
// asset slug too.
export const MC_DEVICES = [
  {
    ...mtInfo('tdeck'),
    env: 'tdeck',
    name: 'LilyGo T-Deck Plus',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 2.8″ 320×240 touch display, QWERTY keyboard, trackball, GPS, microSD.',
  },
  {
    ...mtInfo('wio-tracker-l2'),
    env: 'wio-tracker-l2',
    name: 'Seeed Wio Tracker L2',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 320×240 touch display, GPS, audio, microSD. No keyboard: everything is done by touch.',
  },
  {
    ...mtInfo('m9'),
    env: 'm9',
    name: 'Elecrow ThinkNode M9',
    chip: 'ESP32-S3',
    desc: 'LR1110 LoRa, 2.4″ 320×240 display, QWERTY keyboard with D-pad, GPS, microSD.',
  },
  {
    ...mtInfo('mesh-deck'),
    env: 'mesh-deck',
    name: 'Attaky Mesh Deck/Pager',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa (stock module, LoRa Pager or Pager 1W), 2.4″ 320×240 touch display, optional keyboard, D-pad, GPS. microSD, buzzer and vibration with a LoRa Pager.',
  },
  {
    ...mtInfo('tdeck-pro'),
    env: 'tdeck-pro',
    name: 'LilyGo T-Deck Pro',
    chip: 'ESP32-S3',
    desc: 'SX1262 LoRa, 3.1″ 240×320 black-and-white e-paper with touch, QWERTY keyboard, GPS, microSD.',
  },
  {
    ...mtInfo('p4-amoled-sx1262'),
    env: 'p4-amoled-sx1262',
    name: 'LilyGo T-Display P4 AMOLED + SX1262',
    chip: 'ESP32-P4',
    desc: 'SX1262 LoRa with a switchable internal or external antenna, 4.1″ AMOLED touch screen, optional clip-on keyboard, GPS, microSD.',
  },
  {
    ...mtInfo('p4-amoled-lr2021'),
    env: 'p4-amoled-lr2021',
    name: 'LilyGo T-Display P4 AMOLED + LR2021',
    chip: 'ESP32-P4',
    desc: 'LR2021 LoRa with a switchable internal or external antenna, 4.1″ AMOLED touch screen, optional clip-on keyboard, GPS, microSD. Not tested on hardware yet.',
  },
  {
    ...mtInfo('tanmatsu'),
    env: 'tanmatsu',
    name: 'Nicolai Electronics Tanmatsu',
    chip: 'ESP32-P4',
    desc: 'SX1262 LoRa via the ESP32-C6, 3.92″ 800×480 display, full QWERTY keyboard with function keys, microSD. No touch and no Bluetooth.',
  },
]
