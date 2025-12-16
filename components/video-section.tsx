
"use client"

import { useState, useEffect } from "react"
import VideoHorizontalScroll from "./video-horizontal-scroll"
import type { Video } from "@/types/video"

export default function VideoSection() {
  const [videos, setVideos] = useState<Video[]>([])

  useEffect(() => {
    fetch('/api/videos')
      .then(res => res.json())
      .then((data: Video[]) => {
        console.log("ویدیوهای دریافت شده:", data)
        setVideos(data)
      })
      .catch(error => {
        console.error("خطا در دریافت ویدیوها:", error)
      })
  }, [])

  if (videos.length === 0) return null

  return (
    <section id="videos" className="py-16 bg-gradient-to-b from-[#020c1b] to-darkBlue">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">گالری ویدیو</h2>
          <p className="text-[#a1a1aa] max-w-2xl mx-auto">
            آموزش‌های تخصصی موسیقی و اجراهای زنده
          </p>
        </div>

        <VideoHorizontalScroll videos={videos} />
      </div>
    </section>
  )
}