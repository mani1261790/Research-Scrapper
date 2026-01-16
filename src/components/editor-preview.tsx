"use client"

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { ScrapData } from '@/types'
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
// import { ScrollArea } from "@/components/ui/scroll-area" // Removed unused import
// I didn't install scroll-area. I'll just use standard div overflow.
import { X, Save, Plus } from 'lucide-react'

export function EditorPreview({ initialData, onSave }: { initialData: ScrapData, onSave?: () => void }) {
    const [data, setData] = useState<ScrapData>(initialData)
    const [newTag, setNewTag] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    const handleAddTag = () => {
        if (newTag && !data.tags.includes(newTag)) {
            setData({ ...data, tags: [...data.tags, newTag] })
            setNewTag('')
        }
    }

    const handleRemoveTag = (tag: string) => {
        setData({ ...data, tags: data.tags.filter(t => t !== tag) })
    }

    const handleSaveScrap = async () => {
        setIsSaving(true)
        try {
            const response = await fetch('/api/scraps', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            if (!response.ok) throw new Error('Failed to save')
            alert('Saved successfully!')
            if (onSave) onSave()
        } catch (error) {
            alert('Error saving data')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
                {/* Editor Pane */}
                <Card className="flex flex-col h-full">
                    <CardHeader>
                        <CardTitle>Editor</CardTitle>
                        <CardDescription>Edit content and metadata</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-4 overflow-y-auto">
                        <div className="space-y-2">
                            <Label>Title</Label>
                            <Input
                                value={data.title}
                                onChange={(e) => setData({ ...data, title: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Summary</Label>
                            <Textarea
                                value={data.summary}
                                onChange={(e) => setData({ ...data, summary: e.target.value })}
                                rows={3}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Tags</Label>
                            <div className="flex flex-wrap gap-2 mb-2">
                                {data.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="gap-1">
                                        {tag}
                                        <X className="w-3 h-3 cursor-pointer" onClick={() => handleRemoveTag(tag)} />
                                    </Badge>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <Input
                                    value={newTag}
                                    onChange={(e) => setNewTag(e.target.value)}
                                    placeholder="Add new tag..."
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                                />
                                <Button variant="outline" size="icon" onClick={handleAddTag}>
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-2 flex-1 flex flex-col">
                            <Label>Markdown Content</Label>
                            <Textarea
                                className="flex-1 font-mono text-sm resize-none"
                                value={data.markdown_content}
                                onChange={(e) => setData({ ...data, markdown_content: e.target.value })}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Preview Pane */}
                <Card className="flex flex-col h-full">
                    <CardHeader>
                        <CardTitle>Preview</CardTitle>
                        <CardDescription>Rendered Markdown</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto prose prose-slate dark:prose-invert max-w-none p-6 bg-slate-50 dark:bg-slate-900 rounded-md">
                        <h1>{data.title}</h1>
                        <p className="lead italic text-muted-foreground">{data.summary}</p>
                        <hr className="my-4" />
                        <ReactMarkdown>{data.markdown_content}</ReactMarkdown>

                        {data.youtube_links && data.youtube_links.length > 0 && (
                            <div className="mt-8 border-t pt-4">
                                <h3>Related Videos</h3>
                                <div className="space-y-2">
                                    {data.youtube_links.map((link, i) => (
                                        <ReactMarkdown key={i}>{link}</ReactMarkdown>
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <div className="flex justify-end">
                <Button size="lg" onClick={handleSaveScrap} disabled={isSaving}>
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? 'Saving...' : 'Save to Library'}
                </Button>
            </div>
        </div>
    )
}
