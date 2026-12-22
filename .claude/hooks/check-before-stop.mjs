// Hook Stop : Claude Code lance ce script quand l'IA veut s'arrêter.
// Sortie 0 : elle peut s'arrêter. Sortie 2 : elle reçoit le message et continue.
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

process.chdir(resolve(import.meta.dirname, '../..'))

const lastGreenFile = 'node_modules/.cache/claudia/last-green'
const { stop_hook_active: alreadySentBack } = JSON.parse(readFileSync(0, 'utf8'))

// Limite 1 : ne rien lancer si le code est celui du dernier contrôle réussi.
const fingerprint = codeFingerprint()
if (existsSync(lastGreenFile) && readFileSync(lastGreenFile, 'utf8') === fingerprint) {
  process.exit(0)
}

// Limite 2 : seulement les contrôles rapides, avec une durée maximale.
const check = spawnSync('pnpm', ['check'], { encoding: 'utf8', timeout: 50_000 })

if (check.status === 0) {
  mkdirSync(dirname(lastGreenFile), { recursive: true })
  writeFileSync(lastGreenFile, fingerprint)
  process.exit(0)
}

// Limite 3 : un seul renvoi au travail, puis on prévient Paul.
if (alreadySentBack) {
  const systemMessage = 'pnpm check échoue encore : le code n’est pas en ordre.'
  console.log(JSON.stringify({ systemMessage }))
  process.exit(0)
}

const output = `${check.stdout ?? ''}${check.stderr ?? ''}${check.error?.message ?? ''}`
console.error(
  `pnpm check échoue. Corrige le code sans affaiblir les tests. ` +
    `Si tu n'y arrives pas, explique à Paul ce qui bloque.\n\n${output.slice(-4000)}`,
)
process.exit(2)

// Résume en une empreinte tous les fichiers du projet, sauf les textes et .claude/.
function codeFingerprint() {
  const args = ['ls-files', '-z', '--cached', '--others', '--exclude-standard']
  const list = execFileSync('git', [...args, '--', '.', ':!*.md', ':!.claude'], { encoding: 'utf8' })
  const hash = createHash('sha256')
  for (const path of list.split('\0').filter((path) => path && existsSync(path))) {
    hash.update(`${path}\0`).update(readFileSync(path)).update('\0')
  }
  return hash.digest('hex')
}
