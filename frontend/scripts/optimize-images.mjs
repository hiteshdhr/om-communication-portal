// Writes a resized .webp next to every photo the site imports.
// Run after adding or replacing an image: npm run optimize-images
// The original .jpg/.png files are left untouched.
import { readFile, stat } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'src')
const sources = [join(root, 'assets', 'imageMap.js'), join(root, 'components', 'Navbar.jsx')]
const LOGO_WIDTH = 512
const PHOTO_WIDTH = 1600

async function importedImages() {
  const found = new Set()
  for (const file of sources) {
    const code = await readFile(file, 'utf8')
    for (const m of code.matchAll(/from\s+['"]([^'"]+)\.(?:webp|png|jpe?g)['"]/g)) {
      found.add(resolve(dirname(file), m[1]))
    }
  }
  return [...found]
}

async function firstExisting(base) {
  for (const ext of ['.jpg', '.jpeg', '.png']) {
    try {
      await stat(base + ext)
      return base + ext
    } catch {
      // try the next extension
    }
  }
  return null
}

let before = 0
let after = 0
for (const base of await importedImages()) {
  const input = await firstExisting(base)
  if (!input) continue
  const width = base.endsWith('logo') ? LOGO_WIDTH : PHOTO_WIDTH
  const info = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(`${base}.webp`)
  const size = (await stat(input)).size
  before += size
  after += info.size
  console.log(`${(size / 1024).toFixed(0).padStart(6)} KB -> ${(info.size / 1024).toFixed(0).padStart(5)} KB  ${base.slice(root.length + 1)}.webp`)
}
console.log(`Total: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`)
