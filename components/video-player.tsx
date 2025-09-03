"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, BookOpen } from "lucide-react"

interface Video {
  id: string
  name: string
  description: string
  url: string
}

interface VideoPlayerProps {
  currentVideo: Video | null
}

export function VideoPlayer({ currentVideo }: VideoPlayerProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-[rgb(18,7,53)]/10 to-secondary/10 rounded-t-xl px-6 py-5 border-b border-primary/10">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[rgb(18,7,53)] shadow">
            <Play className="w-5 h-5 text-white" />
          </span>
          <CardTitle className="text-lg font-bold text-balance" style={{ color: 'rgb(18, 7, 53)' }}>
            {currentVideo ? currentVideo.name : "Select a video to start learning"}
          </CardTitle>
        </div>
        {currentVideo && (
          <CardDescription className="text-pretty mt-2 text-sm text-muted-foreground italic">
            {currentVideo.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="p-0">
        {currentVideo ? (
          <div className="aspect-video">
            <iframe
              src={currentVideo.url}
              title={currentVideo.name}
              className="w-full h-full"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
        ) : (
          <div className="aspect-video bg-muted flex items-center justify-center">
            <div className="text-center space-y-2">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">No video selected</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
