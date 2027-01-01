import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const root = process.cwd()
const skillsRoot = path.join(root, 'launch', 'skills')
const MAX_SKILL_LINES = 500
const MAX_LEAF_BYTES = 12 * 1024
const LINK_RE = /(?<!!)\[[^\]]+\]\(([^)#\s]+)(?:#[^)]*)?\)/g

async function walkMarkdown(dir) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch (err) {
    if (err.code === 'ENOENT') return []
    throw err
  }
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walkMarkdown(full)))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(full)
    }
  }
  return files.sort()
}

function extractLocalLinks(mdText, filePath) {
  const results = []
  for (const match of mdText.matchAll(LINK_RE)) {
    const raw = match[1]
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) continue
    results.push({ raw, resolved: path.resolve(path.dirname(filePath), raw) })
  }
  return results
}

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  if (!match) return null
  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)
    if (m) meta[m[1]] = m[2].trim()
  }
  return meta
}

async function exists(filePath) {
  try {
    await stat(filePath)
    return true
  } catch {
    return false
  }
}

const errors = []
const entries = (await readdir(skillsRoot, { withFileTypes: true }))
  .filter((e) => e.isDirectory())
  .sort((a, b) => a.name.localeCompare(b.name))

let skillCount = 0
let leafCount = 0

for (const entry of entries) {
  const skillDir = path.join(skillsRoot, entry.name)
  const skillFile = path.join(skillDir, 'SKILL.md')
  if (!(await exists(skillFile))) {
    errors.push(`${path.relative(root, skillDir)}: 缺少 SKILL.md`)
    continue
  }
  skillCount += 1
  const text = await readFile(skillFile, 'utf8')
  const relSkill = path.relative(root, skillFile)

  const meta = parseFrontmatter(text)
  if (!meta) {
    errors.push(`${relSkill}: 缺少 YAML frontmatter`)
  } else {
    const name = meta.name || ''
    const desc = meta.description || ''
    if (name !== entry.name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
      errors.push(`${relSkill}: frontmatter name (${name}) 须与目录名一致且为小写短横线`)
    }
    if (desc.length < 1 || desc.length > 1024) {
      errors.push(`${relSkill}: description 长度 ${desc.length} 超出 1-1024 范围`)
    }
  }

  const lineCount = text.split(/\r?\n/).length
  if (lineCount > MAX_SKILL_LINES) {
    errors.push(`${relSkill}: 共 ${lineCount} 行，超过 ${MAX_SKILL_LINES} 行上限`)
  }

  const skillLinks = extractLocalLinks(text, skillFile)
  const linkedSet = new Set()
  for (const { raw, resolved } of skillLinks) {
    if (!(await exists(resolved))) {
      errors.push(`${relSkill}: 断链 ${raw}`)
    } else {
      linkedSet.add(resolved)
    }
  }

  const refFiles = await walkMarkdown(path.join(skillDir, 'references'))
  for (const leaf of refFiles) {
    leafCount += 1
    const relLeaf = path.relative(root, leaf)
    const leafText = await readFile(leaf, 'utf8')
    if (!linkedSet.has(leaf)) {
      errors.push(`${relLeaf}: 未从 ${relSkill} 一跳链接（孤儿参考文件）`)
    }
    if (!/^# .+\r?\n\r?\n何时读：.+\r?\n/.test(leafText)) {
      errors.push(`${relLeaf}: 开头应为「# 标题」空一行后接「何时读：……」`)
    }
    const bytes = Buffer.byteLength(leafText, 'utf8')
    if (bytes > MAX_LEAF_BYTES) {
      errors.push(`${relLeaf}: 体积 ${bytes} 字节，超过 ${MAX_LEAF_BYTES} 字节上限`)
    }
    for (const { raw, resolved } of extractLocalLinks(leafText, leaf)) {
      if (!(await exists(resolved))) {
        errors.push(`${relLeaf}: 断链 ${raw}`)
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Skills 校验失败：')
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}

console.log(`Skills 校验通过：共 ${skillCount} 个 Skill、${leafCount} 篇 references 叶子，零断链、零孤儿。`)
