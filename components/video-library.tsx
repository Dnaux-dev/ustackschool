"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Play, Trash2, Star, Users, Clock } from "lucide-react"

interface Video {
  id: string
  name: string
  description: string
  url: string
  instructor: string
  duration: string
  level: string
  category: string
  rating: number
  enrollments: number
}

interface VideoLibraryProps {
  videos: Video[]
  currentVideo: Video | null
  onWatchVideo: (video: Video) => void
  onDeleteVideo: (id: string) => void
}

export function VideoLibrary({ videos, currentVideo, onWatchVideo, onDeleteVideo }: VideoLibraryProps) {
  const formatEnrollments = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`
    }
    return count.toString()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          Learning Library
        </CardTitle>
        <CardDescription>
          {videos.length} video{videos.length !== 1 ? "s" : ""} available
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {videos.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No videos yet</p>
            <p className="text-xs">Add your first video to get started</p>
          </div>
        ) : (
          videos.map((video) => (
            <Card
              key={video.id}
              className={`transition-all hover:shadow-md ${
                currentVideo?.id === video.id ? "ring-2 ring-primary bg-primary/5" : ""
              }`}
            >
              <CardContent className="p-4">
                <div className="space-y-4">
                  {/* Video Title and Category */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm text-balance leading-tight">{video.name}</h4>
                      <Badge variant="secondary" className="text-xs shrink-0">
                        {video.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground text-pretty line-clamp-2">{video.description}</p>
                  </div>

                  {/* Instructor and Level */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium">By {video.instructor}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{video.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{formatEnrollments(video.enrollments)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{video.duration}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs w-fit">
                      {video.level}
                    </Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={() => onWatchVideo(video)}
                      className="flex-1 gap-1"
                      variant={currentVideo?.id === video.id ? "default" : "outline"}
                    >
                      <Play className="w-3 h-3" />
                      {currentVideo?.id === video.id ? "Playing" : "Watch"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onDeleteVideo(video.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  )
}
