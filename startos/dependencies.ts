import { store } from './fileModels/store.yaml'
import { sdk } from './sdk'
import { isOnionAddress, shulcrumPackageId, torPackageId } from './utils'

// Required, not optional: this wallet reads one chain and Shulcrum is what serves it. Running
// rather than merely installed, because a stopped server is a wallet that cannot see its money. No
// health check is required: the index takes days to build and the wallet is useful before it
// finishes, so this package reports the connection itself instead.
//
// The range is unflavored on purpose. Shulcrum's version is flavored (`#blake:...`) and a flavored
// version satisfies an unflavored range only through the `satisfies` list its own package declares,
// which is where that decision belongs.
const shulcrum = sdk.Dependency.required(shulcrumPackageId, {
  description: 'Serves the Bitcoin Blake2b chain to this wallet.',
  metadata: {
    title: 'Shulcrum',
    icon: 'https://raw.githubusercontent.com/TwentyOneLife/shulcrum-startos/main/icon.png',
  },
  versionRange: '>=2.1.2:0',
  kind: 'running',
  healthChecks: [],
})

// Optional, and enabled only when it is used: a testnet4 server given as an onion is the one
// connection that goes through Tor (see main.ts and `torPackageId` in utils.ts). On mainnet the
// server is Shulcrum on the bridge, which Tor's SOCKS port would refuse.
const tor = sdk.Dependency.optional(torPackageId, {
  description: "Routes the wallet's own connections through Tor.",
  metadata: {
    title: 'Tor',
    icon: 'https://raw.githubusercontent.com/Start9Labs/tor-startos/65faea17febc739d910e8c26ff4e61f6333487a8/icon.svg',
  },
  versionRange: '*',
  kind: 'exists',
  enabled: async ({ effects }) => {
    const conf = await store.read().const(effects)
    return (
      conf?.network === 'testnet4' &&
      !!conf.testnet4Server &&
      isOnionAddress(conf.testnet4Server)
    )
  },
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(shulcrum)
  .addDependency(tor)
