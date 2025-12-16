
"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"
import VideoCard from "./video-card"
import type { Video } from "@/types/video"

interface VideoHorizontalScrollProps {
  videos: Video[]
  title?: string
}

export default function VideoHorizontalScroll({ 
  videos, 
  title = "ویدیوها" 
}: VideoHorizontalScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      })
    }
  }

  if (videos.length === 0) return null

  return (
    <div className="relative">
      {title && (
        <h3 className="text-xl font-bold mb-6">{title}</h3>
      )}
      
      <div className="relative group">
        {/* دکمه اسکرول چپ */}
        <button 
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-[#0a192f] border border-[#27272a] w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:border-[#8a2be2]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        
        {/* اسکرول افقی */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide py-2 px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
        
        {/* دکمه اسکرول راست */}
        <button 
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-[#0a192f] border border-[#27272a] w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:border-[#8a2be2]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}