/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React, { useState } from 'react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Plus, Minus, RotateCcw } from 'lucide-react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div className="container mx-auto p-8 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-2xl">Counter</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-primary">
              {count}
            </div>
          </div>

          <div className="flex gap-2 justify-center">
            <Button
              size="lg"
              onClick={() => setCount(count - 1)}
              variant="outline"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              onClick={() => setCount(0)}
              variant="secondary"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              onClick={() => setCount(count + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
