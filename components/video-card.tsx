
"use client"

import { Play, Eye } from "lucide-react"
import type { Video } from "@/types/video"

interface VideoCardProps {
  video: Video
}

export default function VideoCard({ video }: VideoCardProps) {
  const handleClick = () => {
    window.open(video.url, '_blank')
  }

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return "0:00"
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div 
      onClick={handleClick}
      className="group w-72 flex-shrink-0 cursor-pointer bg-[#0a192f] border border-[#27272a] rounded-xl p-4 hover:border-[#8a2be2] transition-all duration-300 hover:scale-[1.02]"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden rounded-lg mb-4">
        <div className="aspect-video bg-gradient-to-br from-[#1e1b4b] to-[#4c1d95] relative">
          {video.thumbnail ? (
            <img 
              src={video.thumbnail} 
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Play className="h-12 w-12 text-white/50" />
            </div>
          )}
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Info */}
      <h3 className="font-bold text-lg mb-2 line-clamp-1">{video.title}</h3>
      
      {video.description && (
        <p className="text-sm text-[#a1a1aa] mb-3 line-clamp-2">
          {video.description}
        </p>
      )}
      
      <div className="flex items-center justify-between text-sm text-[#a1a1aa]">
        <span className="flex items-center gap-1">
          <Eye className="h-4 w-4" />
          {video.views.toLocaleString()} بازدید
        </span>
        <span className="flex items-center gap-1">
          <span>⏱️</span>
          {formatDuration(video.duration)}
        </span>
      </div>
    </div>
  )
}