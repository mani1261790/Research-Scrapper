"use client"

import { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { EditorPreview } from "@/components/editor-preview"
import { ScrapData } from "@/types"
import { Loader2, Search, Sparkles } from "lucide-react"
import Link from 'next/link'

export default function Dashboard() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<ScrapData | null>(null)
  const [error, setError] = useState('')

  const handleScrape = async () => {
    if (!url) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      })

      const result = await res.json()

      if (!res.ok) throw new Error(result.error || 'Failed to scrape')

      setData(result)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-screen flex flex-col">
      <div className="absolute top-4 right-4 md:top-8 md:right-8">
        <Link href="/archive">
          <Button variant="outline">View Archive</Button>
        </Link>
      </div>
      {!data ? (
        <div className="flex-1 flex flex-col items-center justify-center">
          <Card className="w-full max-w-2xl shadow-lg border-2">
            <CardHeader className="text-center space-y-2">
              <div className="mx-auto bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-2">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-3xl font-bold">Research Scrapper</CardTitle>
              <CardDescription className="text-lg">
                Enter a URL to automatically scrape, summarize, and tag content using AI.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 p-8">
              <div className="flex gap-2">
                <Input
                  className="h-12 text-lg"
                  placeholder="https://example.com/article..."
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  disabled={loading}
                  onKeyDown={e => e.key === 'Enter' && handleScrape()}
                />
                <Button size="lg" className="h-12 px-8" onClick={handleScrape} disabled={loading || !url}>
                  {loading ? <Loader2 className="animate-spin mr-2" /> : <Search className="w-4 h-4 mr-2" />}
                  {loading ? 'Processing...' : 'Scrape'}
                </Button>
              </div>
              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-md border border-red-200">
                  Error: {error}
                </div>
              )}

              <div className="text-center text-sm text-muted-foreground mt-8">
                Powered by OpenAI GPT-4o & Supabase
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-4 flex-1">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => setData(null)} className="mb-4 pl-0 hover:pl-2 transition-all">
              ← Scrape Another URL
            </Button>
          </div>
          <EditorPreview initialData={data} onSave={() => setData(null)} />
        </div>
      )}
    </div>
  )
}
