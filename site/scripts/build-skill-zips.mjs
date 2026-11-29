// Builds one ZIP per skill folder in ../skills into public/downloads/.
// Each ZIP holds the skill folder itself (pepper-me/SKILL.md, ...) because
// Claude requires the folder name to match the skill name.
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { zipSync } from 'fflate'

const here = dirname(fileURLToPath(import.meta.url))
const skillsDir = join(here, '../../skills')
const outDir = join(here, '../public/downloads')

function walk(dir, base, files) {
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.')) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full, `${base}/${name}`, files)
    else files[`${base}/${name}`] = [readFileSync(full), { mtime: new Date('2026-01-01T00:00:00Z') }]
  }
}

rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })
for (const skill of readdirSync(skillsDir).sort()) {
  const dir = join(skillsDir, skill)
  if (!statSync(dir).isDirectory()) continue
  const files = {}
  walk(dir, skill, files)
  if (!files[`${skill}/SKILL.md`]) continue
  writeFileSync(join(outDir, `${skill}.zip`), zipSync(files))
  console.log(`zipped ${skill}.zip (${Object.keys(files).length} files)`)
}
