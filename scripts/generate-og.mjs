#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const pythonScript = join(__dirname, 'generate-og.py')
const ogPng = join(__dirname, '..', 'public', 'og-image.png')

const result = spawnSync('python3', [pythonScript], { stdio: 'inherit' })

if (result.status === 0 && existsSync(ogPng)) {
  process.exit(0)
}

console.warn('Pillow/Python generation failed; falling back to embedded assets if present.')
if (!existsSync(ogPng)) {
  console.error('Missing public/og-image.png — install Pillow (`pip3 install pillow`) and retry.')
  process.exit(1)
}
