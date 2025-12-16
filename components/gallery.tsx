
"use client"

import { useState, useEffect, useRef } from "react" 
import { Play, ChevronLeft, ChevronRight } from "lucide-react"
import type { Video } from "@/types/video"


export default function Gallery() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(0) 
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch('/api/videos')
      .then(res => res.json())
      .then((data: Video[]) => {
        setVideos(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // تنظیمات صفحه‌بندی
  const ITEMS_PER_PAGE = 6 
  const totalPages = Math.ceil(videos.length / ITEMS_PER_PAGE)
  
  // ویدیوهای صفحه فعلی
  const startIndex = currentPage * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentVideos = videos.slice(startIndex, endIndex)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320 
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  if (loading) {
    return (
      <section id="gallery" className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8a2be2] mx-auto"></div>
        </div>
      </section>
    )
  }

  if (videos.length === 0) {
    return (
      <section id="gallery" className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">هنوز ویدیویی اضافه نشده</p>
          <p className="text-gray-500 text-sm mt-2">
            از پنل ادمین می‌توانید ویدیو اضافه کنید
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="gallery" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">گالری ویدیویی</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            کلیک کنید تا ویدیو پخش شود
          </p>
        </div>

        {/* نمایش ویدیوها-*/}
        <div className="grid grid-cols-3 gap-6">
          {currentVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => window.open(video.url, '_blank')}
              className="relative overflow-hidden rounded-xl cursor-pointer group"
            >
              {/* Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden shadow-lg">
                {video.thumbnail ? (
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                    <Play className="h-16 w-16 text-gray-400" />
                  </div>
                )}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                    <Play className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>

              {/* اطلاعات */}
              <div className="mt-4 text-center">
                <h3 className="font-bold text-lg text-gray-900">{video.title}</h3>
                {video.description && (
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                    {video.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* صفحه‌بندی  */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-6">
            {/* دکمه‌های صفحه‌بندی */}
            <div className="flex items-center gap-4">
              <button
                onClick={prevPage}
                disabled={currentPage === 0}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-5 w-5" />
                قبلی
              </button>
              
              {/* شماره صفحات */}
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      currentPage === i
                        ? 'bg-[#8a2be2] text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    } transition-colors`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              
              <button
                onClick={nextPage}
                disabled={currentPage === totalPages - 1}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                بعدی
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            
            {/* اطلاعات صفحه */}
            <p className="text-gray-600 text-sm">
              صفحه {currentPage + 1} از {totalPages} • 
              نمایش {startIndex + 1}-{Math.min(endIndex, videos.length)} از {videos.length} ویدیو
            </p>
          </div>
        )}


        {videos.length <= 6 && (
          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600">
              {videos.length} ویدیو در گالری
            </p>
          </div>
        )}
      </div>
    </section>
  )
}