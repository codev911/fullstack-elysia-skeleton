/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React from 'react'
import Router from './router'

export default function App() {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <title>Bun, Elysia & React</title>
        <meta name="description" content="Bun, Elysia & React" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Router />
      </body>
    </html>
  )
} 