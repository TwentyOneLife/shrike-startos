import { VersionInfo } from '@start9labs/start-sdk'

/** The Shrike release this package installs, as its own tag names it. */
export const SHRIKE_VERSION = 'v2.5.5-blake2b.26'
/** The same release as its Debian package names it, which is what the image installs. */
export const SHRIKE_DEBVERSION = '2.5.5-26'

export const current = VersionInfo.of({
  // Flavored, as Shulcrum's package is: this is a wallet for one chain, and the flavor is what
  // stops it satisfying anything that wanted Sparrow on Bitcoin. The number tracks Shrike's
  // upstream version; the revision after it is this package's own.
  version: '#blake:2.5.5:21',
  releaseNotes: {
    en_US:
      "Rebuilt on the current StartOS packaging SDK (start-sdk 4.1.0, requires StartOS 0.4.2 or newer). The wallet itself is unchanged and keeps all its settings and wallets. The new SDK clears the security advisories in the packaging toolchain and fixes a slow memory growth in health checks. An unused proxy setting left in the package's own settings by an older version is removed.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
