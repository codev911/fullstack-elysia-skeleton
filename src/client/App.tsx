/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React from 'react'
import Router, { useRouter, routes } from './router'
import Header from './components/ui/header'

function PageContent() {
  const { currentPath } = useRouter()
  const Component = routes[currentPath] || routes['/']

  return <Component />
}

function AppContent() {
  return (
    <>
      <Header />
      <PageContent />
    </>
  )
}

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
        <Router>
          <AppContent />
        </Router>
      </body>
    </html>
  )
} 