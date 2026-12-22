// Hook PreToolUse : Claude Code lance ce script avant chaque commande de l'IA.
// Avant un `git push`, il demande l'accord de Paul si un test a été changé ou
// supprimé. Il compare le résultat, quelle que soit la façon de modifier le fichier.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const { tool_input: input, cwd } = JSON.parse(readFileSync(0, 'utf8'))

const push = /(?:^|&&|\|\||[\n;&|(])\s*git(?:\s+-\S+(?:\s+[^-\s]\S*)?)*\s+push\b/.exec(input.command ?? '')
if (!push) process.exit(0)

// Une commande placée avant le push pourrait encore changer un test après ce contrôle.
const before = input.command.slice(0, push.index).trim()
const cd = /^cd\s+(["']?)([^"'\n;&|]+)\1$/.exec(before)
if ((before !== '' && !cd) || /\s-C\b/.test(push[0])) {
  answer('deny', 'Lance `git push` dans une commande à part, sans rien avant : les tests sont comparés juste avant le push.')
}
const directory = cd ? resolve(cwd, cd[2].trim()) : cwd

let changes
try {
  const pushed = `refs/remotes/origin/${git('branch', '--show-current')}`
  // Ce qui est déjà sur GitHub a déjà été accepté.
  const accepted = git('for-each-ref', pushed) ? changedTests(pushed) : []
  changes = changedTests().filter((change) => !accepted.includes(change))
} catch (error) {
  answer('ask', `Impossible de comparer les tests avec main : ${error.message}`)
}
if (changes.length > 0) {
  const shown = changes.slice(0, 15).join('\n')
  const more = changes.length > 15 ? `\n… et ${changes.length - 15} autres` : ''
  answer('ask', `Des tests existants ont été changés ou supprimés. Lignes retirées :\n${shown}${more}\nAccepter seulement si la fiche le justifie.`)
}

// Lignes de tests retirées jusqu'à `end`, ou jusqu'aux fichiers actuels. Deux points
// de départ : `main`, et le premier commit de la branche qui touche aux tests, celui
// où ils sont rouges.
function changedTests(end) {
  const base = git('merge-base', 'origin/main', end ?? 'HEAD')
  const commits = git('log', '--reverse', '--format=%H', `${base}..${end ?? 'HEAD'}`, '--', 'tests')
  const starts = [base, commits.split('\n')[0]].filter(Boolean)
  return [...new Set(starts.flatMap((start) => removedLines(start, end)))]
}

function removedLines(start, end) {
  const range = end ? [start, end] : [start]
  const diff = git('diff', '--unified=0', '--no-renames', '--no-color', '--no-ext-diff', '-w', ...range, '--', 'tests')
  let file = ''
  const lines = []
  for (const line of diff.split('\n')) {
    if (line.startsWith('--- ')) file = line.slice(6)
    else if (line.startsWith('-') && !isHarmless(line.slice(1))) lines.push(`${file} : ${line.slice(1).trim()}`)
  }
  return lines
}

// Compléter un import ou un commentaire ne change pas ce qui est vérifié.
function isHarmless(line) {
  return /^\s*(?:$|\/\/|import\b|\} from\b)/.test(line)
}

function git(...args) {
  return execFileSync('git', args, { cwd: directory, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
}

function answer(permissionDecision, permissionDecisionReason) {
  const hookSpecificOutput = { hookEventName: 'PreToolUse', permissionDecision, permissionDecisionReason }
  console.log(JSON.stringify({ hookSpecificOutput }))
  process.exit(0)
}
