// This repo has no library build — Tailwind v4 utility CSS, and the
// next/font-generated @font-face rules for Inter/Geist Mono, only exist
// after `next build`, and Next/Turbopack writes them under content-hashed
// filenames (.next/static/chunks/*.css) that change every build. This
// copies the compiled Tailwind stylesheet (the largest chunk) and the
// font-face stylesheet (the one referencing next/font's self-hosted
// woff2s) to stable paths that design-sync's cssEntry/extraFonts can
// point at, and copies the referenced woff2 files alongside.
import { readdirSync, statSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs"
import { join, dirname } from "node:path"

const dir = ".next/static/chunks"
const cssFiles = readdirSync(dir).filter((f) => f.endsWith(".css"))
const withSize = cssFiles.map((f) => ({ f, size: statSync(join(dir, f)).size }))
withSize.sort((a, b) => b.size - a.size)

const largest = withSize[0].f
mkdirSync(".design-sync/.cache", { recursive: true })
copyFileSync(join(dir, largest), ".design-sync/.cache/compiled.css")
console.log(`extract-css: copied ${largest} -> .design-sync/.cache/compiled.css`)

const fontChunk = withSize.find((c) => readFileSync(join(dir, c.f), "utf8").includes("@font-face"))
if (fontChunk) {
  const fontsDir = ".design-sync/.cache/fonts"
  const mediaDir = ".design-sync/.cache/media"
  mkdirSync(fontsDir, { recursive: true })
  mkdirSync(mediaDir, { recursive: true })
  let css = readFileSync(join(dir, fontChunk.f), "utf8")
  const urls = [...css.matchAll(/url\((\.\.\/media\/[^)]+)\)/g)].map((m) => m[1])
  for (const rel of urls) {
    const src = join(dir, rel) // dir/../media/... == .next/static/media/...
    const name = rel.split("/").pop()
    // Next's content-hashed font filenames can contain characters (e.g. `~`)
    // that trip the design-sync upload API's reserved-path guard — sanitize
    // to a safe name and rewrite the CSS url() to match.
    const safeName = name.replace(/[^A-Za-z0-9.-]/g, "_")
    copyFileSync(src, join(mediaDir, safeName))
    if (safeName !== name) css = css.split(`../media/${name}`).join(`../media/${safeName}`)
  }
  writeFileSync(join(fontsDir, "fonts.css"), css)
  console.log(`extract-css: copied ${fontChunk.f} -> ${fontsDir}/fonts.css (+ ${urls.length} woff2 files, sanitized)`)
} else {
  console.log("extract-css: no @font-face chunk found")
}
