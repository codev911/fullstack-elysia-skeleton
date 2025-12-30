import { Elysia } from 'elysia'
import { renderToReadableStream } from 'react-dom/server'
import { createElement } from 'react'
import App from './client/App'

// Client bundle di-embed saat build
declare const __CLIENT_BUNDLE__: string
const CLIENT_BUNDLE = __CLIENT_BUNDLE__

const app = new Elysia()
  .get('/client/index.js', () => {
    return new Response(CLIENT_BUNDLE, {
      headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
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

console.log(`🚀 Server running at http://localhost:${app.server?.port}`)
