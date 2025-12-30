/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React from 'react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Zap, Rocket, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2 text-primary">Welcome to ClipBoost</h1>
        <p className="text-muted-foreground">Modern full-stack web application</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Zap className="h-8 w-8 text-yellow-500 mb-2" />
            <CardTitle>Lightning Fast</CardTitle>
            <CardDescription>Built with Bun runtime for blazing performance</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Rocket className="h-8 w-8 text-blue-500 mb-2" />
            <CardTitle>SSR Ready</CardTitle>
            <CardDescription>Server-side rendering with React hydration</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Sparkles className="h-8 w-8 text-purple-500 mb-2" />
            <CardTitle>Beautiful UI</CardTitle>
            <CardDescription>Styled with shadcn/ui components</CardDescription>
          </CardHeader>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Tech Stack</CardTitle>
          <CardDescription>Powered by modern technologies</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm">Bun</Button>
            <Button variant="secondary" size="sm">Elysia</Button>
            <Button variant="secondary" size="sm">React 19</Button>
            <Button variant="secondary" size="sm">TypeScript</Button>
            <Button variant="secondary" size="sm">Tailwind CSS</Button>
            <Button variant="secondary" size="sm">shadcn/ui</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
