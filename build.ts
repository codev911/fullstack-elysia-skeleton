#!/usr/bin/env bun

import { build } from 'bun'
import { writeFile } from 'node:fs/promises'
import { unlinkSync, existsSync } from 'node:fs'
import { mkdirSync } from 'node:fs'
import { rimrafSync } from 'rimraf'

rimrafSync('./dist')
console.log('🔨 Building client bundle...')

// 1. Build client bundle
await build({
  entrypoints: ['./src/react/index.tsx'],
  outdir: './client',
  target: 'browser',
  splitting: false,
  minify: true,
  sourcemap: 'inline',
})

console.log('✅ Client bundle built')

// 2. Baca hasil build client
const clientBundle = await Bun.file('./client/index.js').text()
console.log(`📦 Client bundle size: ${(clientBundle.length / 1024).toFixed(2)} KB`)

// 3. Create temp server file dengan embedded bundle
const tempServerFile = `
import { Elysia } from 'elysia'
import { renderToReadableStream } from 'react-dom/server'
import { createElement } from 'react'
import App from '../src/react/App'

const CLIENT_BUNDLE = ${JSON.stringify(clientBundle)}

const app = new Elysia()
  .get('/', async () => {
    const app = createElement(App)
    const stream = await renderToReadableStream(app, {
      bootstrapScripts: ['/client/index.js'],
    })
    return new Response(stream, {
      headers: { 'Content-Type': 'text/html' },
    })
  })
  .get('/client/index.js', () => {
    return new Response(CLIENT_BUNDLE, {
      headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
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

// 4. Compile jadi executable using subprocess
const proc = Bun.spawn(['bun', 'build', '--compile', './dist/index-embedded.ts', '--outfile', './dist/clipboost'])
await proc.exited

// Clean up temp file
unlinkSync('./dist/index-embedded.ts')
rimrafSync('./client')

// Copy executable to root
await Bun.write('./clipboost', Bun.file('./dist/clipboost'))

console.log('✅ Build complete! Executable: ./clipboost')
console.log('Run: ./clipboost')
