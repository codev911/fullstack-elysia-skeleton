/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React from 'react'
import Router from './router'

export default function App() {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <title>ClipBoost</title>
        <meta name="description" content="Modern full-stack web application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="/client/styles/globals.css" rel="stylesheet" />
      </head>
      <body>
        <Router />
      </body>
    </html>
  )
} 