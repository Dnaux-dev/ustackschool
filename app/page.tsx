"use client"

import { useState } from "react"
import { PlatformHeader } from "@/components/platform-header"
import { VideoPlayer } from "@/components/video-player"
import { AddVideoModal } from "@/components/add-video-modal"
import { VideoLibrary } from "@/components/video-library"
import { AIRecommendations } from "@/components/ai-recommendations"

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

export default function AIEdTechPlatform() {
  const [videos, setVideos] = useState<Video[]>([
    {
      id: "1",
      name: "Introduction to Machine Learning",
      description:
        "Learn the fundamentals of ML algorithms and their applications in modern technology. This comprehensive course covers supervised learning, unsupervised learning, and neural networks.",
      url: "https://www.youtube.com/embed/ukzFI9rgwfU",
      instructor: "Dr. Sarah Chen",
      duration: "3h 45m",
      level: "Beginner",
      category: "Data Science",
      rating: 4.8,
      enrollments: 12500,
    },
    {
      id: "2",
      name: "React Hooks Deep Dive",
      description:
        "Master React Hooks with practical examples and best practices for modern web development. Build real-world applications using useState, useEffect, and custom hooks.",
      url: "https://www.youtube.com/embed/O6P86uwfdR0",
      instructor: "Alex Rodriguez",
      duration: "2h 30m",
      level: "Intermediate",
      category: "Programming",
      rating: 4.9,
      enrollments: 8750,
    },
  ])

  const [currentVideo, setCurrentVideo] = useState<Video | null>(videos[0] || null)

  const handleAddVideo = (videoData: Omit<Video, "id">) => {
    const newVideo: Video = {
      id: Date.now().toString(),
      ...videoData,
    }
    setVideos([...videos, newVideo])
  }

  const handleDeleteVideo = (id: string) => {
    setVideos(videos.filter((video) => video.id !== id))
    if (currentVideo?.id === id) {
      setCurrentVideo(videos.find((video) => video.id !== id) || null)
    }
  }

  const handleWatchVideo = (video: Video) => {
    setCurrentVideo(video)
  }

  return (
    <div className="min-h-screen bg-background">
      <PlatformHeader />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Player Section */}
          <div className="lg:col-span-2 space-y-6">
            <VideoPlayer currentVideo={currentVideo} />
            <div className="flex flex-col items-center gap-6">
              <AddVideoModal onAddVideo={handleAddVideo} />
              {currentVideo && (
                <div className="w-full max-w-xl bg-card rounded-2xl shadow-lg p-6 border border-primary/20 flex flex-col gap-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="inline-block w-10 h-10 rounded-full bg-[rgb(18,7,53)] flex items-center justify-center text-white font-bold text-xl shadow">
                      {currentVideo.name.charAt(0)}
                    </span>
                    <h3 className="text-xl font-bold mb-0" style={{ color: 'rgb(18, 7, 53)' }}>Now Watching</h3>
                  </div>
                  <div className="font-semibold text-lg leading-tight" style={{ color: 'rgb(18, 7, 53)' }}>{currentVideo.name}</div>
                  <div className="text-sm text-muted-foreground mb-2 italic">{currentVideo.description}</div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    <div className="flex flex-col items-start">
                      <span className="text-muted-foreground">Instructor</span>
                      <span className="font-medium text-foreground">{currentVideo.instructor}</span>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium text-foreground">{currentVideo.duration}</span>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-muted-foreground">Level</span>
                      <span className="font-medium text-foreground">{currentVideo.level}</span>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-muted-foreground">Category</span>
                      <span className="font-medium text-foreground">{currentVideo.category}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <VideoLibrary
              videos={videos}
              currentVideo={currentVideo}
              onWatchVideo={handleWatchVideo}
              onDeleteVideo={handleDeleteVideo}
            />
            <AIRecommendations />
          </div>
        </div>
      </div>
    </div>
  )
}
