import { withBase } from './basePath'

// Configuration for the in-browser flasher. FIRMWARE_VERSION is the fallback
// used if the GitHub API call fails (rate limit, offline, etc.) — the live
// version list is fetched at page load via releaseCatalog().
export const FIRMWARE_VERSION = 'v8.3.0'
export const REPO = 'oumike/camillia-mt'

// Same-origin proxy path. Vite (dev) and nginx (prod) forward /firmware/<tag>/<file>
// to https://github.com/<repo>/releases/download/<tag>/<file>, adding CORS
// headers so esp-web-tools' fetch() can read the .bin. GitHub release-assets
// CDN itself does not send Access-Control-Allow-Origin.
export const PROXY_BASE = withBase('/firmware')

// platformio env name -> release asset slug (matches release.sh's env_out_name).
const ASSET_SLUG = {
  'tdeck': 'tdeck',
  'tdeck-pro': 'tdeck-pro',
  'tlora-pager-tft': 'tlora-pager-tft',
  'cardputer-cap': 'cardputer-cap',
  'heltec-v4': 'heltec',
  // No device entry points at these, and no release publishes them either:
  // orientation is a runtime setting now (camillia-mt#77), so the -vertical
  // envs are USB-flash-only builds with the portrait default pre-set. The
  // mappings stay so the names resolve if one is ever published by hand.
  'heltec-v4-vertical': 'heltec-vertical',
  // env_out_name() in release.sh only rewrites the two heltec-v4 slugs; every
  // other env keeps its own name, these included.
  'heltec-r8': 'heltec-r8',
  'heltec-r8-vertical': 'heltec-r8-vertical',
  'mesh-deck': 'mesh-deck',
  'm9': 'm9',
  'wio-tracker-l2': 'wio-tracker-l2',
  'crowpanel-35': 'crowpanel-35',
  'crowpanel-50': 'crowpanel-50',
  'p4-amoled-sx1262': 'p4-amoled-sx1262',
  'p4-amoled-lr2021': 'p4-amoled-lr2021',
  'tanmatsu': 'tanmatsu',
}

// Linux targets: release.yml's arm64 .deb rather than a flashable .bin.
const LINUX_ASSET = {
  'cardputer-zero': (version) => `camillia-cardputer-zero-${version}_arm64.deb`,
}

export function firmwareAssetName(env, version) {
  if (LINUX_ASSET[env]) return LINUX_ASSET[env](version)
  const slug = ASSET_SLUG[env]
  if (!slug) throw new Error(`No release asset mapping for env "${env}"`)
  return `camillia-mt-${slug}-${version}.bin`
}

// The two firmwares the flasher can write. Each has its own release repo, its
// own same-origin proxy path (nginx.conf / vite.config.js), and its own asset
// naming. fallbackVersion stands in when the GitHub API is unreachable; the
// chat server has none, since a tag it guessed at may not exist.
export const MT_FIRMWARE = {
  name: 'Camillia-MT',
  repo: REPO,
  proxyBase: PROXY_BASE,
  assetName: firmwareAssetName,
  fallbackVersion: FIRMWARE_VERSION,
}

// Release asset names from camillia-chat-server's release.sh: the PlatformIO
// env name as is, so no slug table.
export const CS_FIRMWARE = {
  name: 'Camillia Chat Server',
  repo: 'oumike/camillia-chat-server',
  proxyBase: withBase('/cs-firmware'),
  assetName: (env, version) => env === 'cardputer-zero'
    ? `camillia-chat-server-${env}-${version}_arm64.deb`
    : `camillia-chat-server-${env}-${version}.bin`,
  fallbackVersion: null,
}

// camillia-mc's release.sh: camillia-mc-<env>-<tag>.bin, the merged factory
// image at 0x0, with the env name as the slug.
export const MC_FIRMWARE = {
  name: 'Camillia for MeshCore',
  repo: 'oumike/camillia-mc',
  proxyBase: withBase('/mc-firmware'),
  assetName: (env, version) => `camillia-mc-${env}-${version}.bin`,
  fallbackVersion: null,
}

export function firmwareUrl(product, env, version) {
  return `${product.proxyBase}/${version}/${product.assetName(env, version)}`
}

export function releaseUrl(product, version) {
  return `https://github.com/${product.repo}/releases/tag/${encodeURIComponent(version)}`
}

// esp-web-tools manifest. release.sh writes one merged bin at offset 0x0, so
// the manifest mirrors that with the chip family declared by the device. The
// part URL must be absolute — esp-web-tools calls `new URL(path)` without a
// base — so we resolve against window.location.origin (same-origin proxy).
export function manifestFor(product, device, version) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  return {
    name: `${product.name} (${device.name})`,
    version,
    new_install_prompt_erase: true,
    builds: [
      {
        chipFamily: device.chip,
        parts: [
          { path: `${origin}${firmwareUrl(product, device.env, version)}`, offset: 0 },
        ],
      },
    ],
  }
}

// Encode the manifest as a data: URL so esp-web-install-button can fetch it
// without any lifecycle (blob URLs can be revoked before the button reads them).
export function manifestDataUrl(product, device, version) {
  const json = JSON.stringify(manifestFor(product, device, version))
  return `data:application/json;charset=utf-8,${encodeURIComponent(json)}`
}

// Fetch all GitHub releases (paginated) and return an ordered catalog:
// [{ tag, assetNames, notes, url } ...], newest first. Drafts are skipped.
export async function releaseCatalog(repo = REPO) {
  const perPage = 100
  const maxPages = 10
  const out = []

  for (let page = 1; page <= maxPages; page += 1) {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/releases?per_page=${perPage}&page=${page}`,
      {
        headers: { Accept: 'application/vnd.github+json' },
      }
    )
    if (!res.ok) throw new Error(`GitHub API ${res.status}`)
    const data = await res.json()
    if (!Array.isArray(data)) throw new Error('Unexpected releases response')

    for (const rel of data) {
      if (!rel || rel.draft || !rel.tag_name) continue
      const assetNames = Array.isArray(rel.assets)
        ? rel.assets
            .map(a => a?.name)
            .filter(Boolean)
        : []
      out.push({
        tag: rel.tag_name,
        assetNames,
        notes: rel.body ?? '',
        url: rel.html_url ?? '',
        // GitHub's own flag, not a guess from the tag text. release.sh --alpha
        // publishes with --prerelease, which is the same bit the device's
        // stable OTA route relies on to not see these builds.
        prerelease: !!rel.prerelease,
      })
    }

    if (data.length < perPage) break
  }

  // An empty list is an answer, not a failure: the chat server had no release
  // at all when its page went up, and that must not read as "GitHub is down".
  return out
}

// Stable releases that have a flashable asset for this env, newest first.
//
// Prereleases are filtered out here rather than at the call site so there is
// exactly one place that decides what the flasher may install. Alphas exist to
// be tested by people who already know how to get one -- by tag on GitHub, or
// over the device's own alpha OTA route -- and offering them beside the stable
// list on the front page invites installing one by accident.
function releasesForEnv(product, catalog, env) {
  if (!Array.isArray(catalog)) return []
  return catalog.filter(rel => {
    if (!rel || !rel.tag || !Array.isArray(rel.assetNames)) return false
    if (rel.prerelease) return false
    return rel.assetNames.includes(product.assetName(env, rel.tag))
  })
}

// Return stable version tags that have a flashable asset for this env.
export function versionsForEnv(product, catalog, env) {
  return releasesForEnv(product, catalog, env).map(rel => rel.tag)
}

// Backward-compatible helper for callers that still want a single latest tag.
export async function latestVersion() {
  const catalog = await releaseCatalog()
  const top = catalog[0]?.tag
  if (!top) throw new Error('No tag_name in release response')
  return top
}
