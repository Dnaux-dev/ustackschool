"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"

interface Video {
  id: string
  name: string
  description: string
  url: string
}

interface AddVideoFormProps {
  onAddVideo: (video: Omit<Video, "id">) => void
}

export function AddVideoForm({ onAddVideo }: AddVideoFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    url: "",
  })

  const extractVideoId = (url: string) => {
    const regex = /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/
    const match = url.match(regex)
    return match ? match[1] : null
  }

  const convertToEmbedUrl = (url: string) => {
    const videoId = extractVideoId(url)
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.description && formData.url) {
      onAddVideo({
        name: formData.name,
        description: formData.description,
        url: convertToEmbedUrl(formData.url),
      })
      setFormData({ name: "", description: "", url: "" })
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Plus className="w-5 h-5 text-primary" />
          <CardTitle>Add New Learning Video</CardTitle>
        </div>
        <CardDescription>Expand your learning library with new educational content</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Video Title</Label>
              <Input
                id="name"
                placeholder="Enter video title"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url">YouTube URL</Label>
              <Input
                id="url"
                placeholder="https://youtube.com/watch?v=..."
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe what this video covers"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={3}
            />
          </div>
          <Button type="submit" className="w-full gap-2">
            <Plus className="w-4 h-4" />
            Add Video to Library
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
