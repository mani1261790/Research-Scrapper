"use client"

import { useEffect, useState } from 'react'
import { Scrap } from "@/types"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Loader2, Search } from "lucide-react"

export default function ArchivePage() {
    const [scraps, setScraps] = useState<Scrap[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')

    useEffect(() => {
        fetchScraps()
    }, []) // Initial fetch

    const fetchScraps = async (query = '') => {
        setLoading(true)
        try {
            const res = await fetch(`/api/scraps${query ? `?search=${query}` : ''}`)
            const data = await res.json()
            if (Array.isArray(data)) {
                setScraps(data)
            }
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            fetchScraps(search)
        }
    }

    return (
        <div className="container mx-auto p-4 md:p-8 min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Knowledge Archive</h1>
                <Link href="/">
                    <Button variant="outline">New Scrap</Button>
                </Link>
            </div>

            <div className="flex gap-4 mb-8 max-w-xl">
                <Input
                    placeholder="Search title, summary..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    onKeyDown={handleSearch}
                />
                <Button onClick={() => fetchScraps(search)}>
                    <Search className="w-4 h-4 mr-2" />
                    Search
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center mt-20"><Loader2 className="animate-spin w-8 h-8 text-muted-foreground" /></div>
            ) : scraps.length === 0 ? (
                <div className="text-center text-muted-foreground mt-20">No scraps found.</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {scraps.map(scrap => (
                        <Card key={scrap.id} className="flex flex-col hover:border-primary/50 transition-colors cursor-pointer group">
                            <CardHeader>
                                <CardTitle className="leading-normal group-hover:text-primary transition-colors">{scrap.title}</CardTitle>
                                <div className="flex flex-wrap gap-2 mt-2 pt-2">
                                    {scrap.tags?.map((tag, i) => (
                                        <Badge key={i} variant="secondary" className="text-xs font-normal">{tag}</Badge>
                                    ))}
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-sm text-muted-foreground line-clamp-4 leading-relaxed">
                                    {scrap.summary}
                                </p>
                            </CardContent>
                            <CardFooter className="text-xs text-muted-foreground border-t pt-4 flex justify-between items-center">
                                <span>{new Date(scrap.created_at).toLocaleDateString()}</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary font-medium">Read more →</span>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
