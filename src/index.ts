import { Elysia } from 'elysia'
import { staticPlugin } from '@elysiajs/static'
import { renderToReadableStream } from 'react-dom/server'
import { createElement } from 'react'
import { rimrafSync } from 'rimraf'
import App from './client/App'

rimrafSync('./client')

// Build CSS with Tailwind CLI
console.log('🎨 Building CSS...')
const cssProc = Bun.spawn(['bunx', '@tailwindcss/cli', '-i', './src/client/styles/globals.css', '-o', './client/styles/globals.css', '--minify'])
await cssProc.exited

// Build client JS
await Bun.build({
  entrypoints: ['./src/client/index.tsx'],
  outdir: './client',
})

const app = new Elysia()
  .use(staticPlugin({
    assets: 'client',
    prefix: '/client',
  }))
  .get('/*', async () => {
    // create our react App component
    const app = createElement(App)

    // render the app component to a readable stream
    const stream = await renderToReadableStream(app, {
      bootstrapScripts: ['/client/index.js'],
    })

    // output the stream as the response
    return new Response(stream, {
      headers: { 'Content-Type': 'text/html' },
    })
  })
  .listen(3000)

console.log(`🚀 Server running at http://localhost:${app.server?.port}`)