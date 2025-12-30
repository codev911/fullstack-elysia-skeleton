#!/usr/bin/env bun

import { build } from 'bun'
import { writeFile } from 'node:fs/promises'
import { unlinkSync, existsSync } from 'node:fs'
import { mkdirSync } from 'node:fs'
import { rimrafSync } from 'rimraf'

rimrafSync('./dist')

// 1. Build CSS with Tailwind CLI
console.log('🎨 Building CSS with Tailwind...')
const cssProc = Bun.spawn(['bunx', '@tailwindcss/cli', '-i', './src/client/styles/globals.css', '-o', './client/styles/globals.css', '--minify'])
await cssProc.exited

console.log('✅ CSS built')

// 2. Build client bundle
console.log('🔨 Building client bundle...')
await build({
  entrypoints: ['./src/client/index.tsx'],
  outdir: './client',
  target: 'browser',
  splitting: false,
  minify: true,
  sourcemap: 'inline',
})

console.log('✅ Client bundle built')

// 3. Baca hasil build client & CSS
const clientBundle = await Bun.file('./client/index.js').text()
const cssBundle = await Bun.file('./client/styles/globals.css').text()
console.log(`📦 Client bundle size: ${(clientBundle.length / 1024).toFixed(2)} KB`)
console.log(`📦 CSS bundle size: ${(cssBundle.length / 1024).toFixed(2)} KB`)

// 4. Create temp server file dengan embedded bundle
const tempServerFile = `
import { Elysia } from 'elysia'
import { renderToReadableStream } from 'react-dom/server'
import { createElement } from 'react'
import App from '../src/client/App'

const CLIENT_BUNDLE = ${JSON.stringify(clientBundle)}
const CSS_BUNDLE = ${JSON.stringify(cssBundle)}

const app = new Elysia()
  .get('/client/index.js', () => {
    return new Response(CLIENT_BUNDLE, {
      headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
    })
  })
  .get('/client/styles/globals.css', () => {
    return new Response(CSS_BUNDLE, {
      headers: { 'Content-Type': 'text/css; charset=utf-8' },
    })
  })
  .get('/*', async () => {
    const app = createElement(App)
    const stream = await renderToReadableStream(app, {
      bootstrapScripts: ['/client/index.js'],
    })
    return new Response(stream, {
      headers: { 'Content-Type': 'text/html' },
    })
  })
  .listen(3000)

console.log(\`🚀 Server running at http://localhost:\${app.server?.port}\`)
`

// Create dist folder if not exists
if (!existsSync('./dist')) {
  mkdirSync('./dist', { recursive: true })
}

await writeFile('./dist/index-embedded.ts', tempServerFile)

console.log('🔨 Compiling to standalone executable...')

// 5. Compile jadi executable using subprocess
const proc = Bun.spawn(['bun', 'build', '--compile', './dist/index-embedded.ts', '--outfile', './dist/clipboost'])
await proc.exited

// Clean up temp file
unlinkSync('./dist/index-embedded.ts')
rimrafSync('./client')

console.log('✅ Build complete! Executable: ./dist/clipboost')
console.log('Run: ./dist/clipboost')
