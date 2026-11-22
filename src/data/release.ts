import data from './release.json'
import { origins, repositories } from './site'

export type ReleaseAsset = { os: string; arch: string; file: string; sha256: string }

export const release = data

export const releaseUrl = `${repositories.cli}/releases/tag/${release.version}`

export function assetUrl(file: string): string {
  return `${repositories.cli}/releases/download/${release.version}/${file}`
}

export const installCommand = `curl -fsSL ${origins.api}/install.sh | sudo sh -s -- --token <machine-token>`

export const verifyCommands = [
  `curl -fsSLO ${assetUrl('scriptsh-linux-amd64')}`,
  `curl -fsSLO ${assetUrl(release.checksumsFile)}`,
  `sha256sum --check --ignore-missing ${release.checksumsFile}`,
  `gh attestation verify scriptsh-linux-amd64 --repo ${release.repository}`,
] as const
