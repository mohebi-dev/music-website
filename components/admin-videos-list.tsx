"use client"

import { Trash2, Play, Eye, Plus } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

interface Video {
  id: string
  title: string
  description: string | null
  url: string
  thumbnail: string | null
  duration: number | null
  views: number
  createdAt: string
}

export default function AdminVideosList() {
  const [videos, setVideos] = useState<Video[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0) 

  const fetchVideos = async () => {
    try {
      console.log("🔍 شروع fetch ویدیوها...")
      setIsLoading(true)
      setError(null)
      
      const apiUrl = "/api/videos"
      console.log("📡 آدرس API:", apiUrl)
      
      const response = await fetch(apiUrl)
      console.log("📊 وضعیت پاسخ:", response.status, response.ok)
      
      if (!response.ok) {
        throw new Error(`خطا در دریافت ویدیوها: ${response.status}`)
      }
      
      const data = await response.json()
      console.log("🎬 داده دریافت شده:", data)
      

      if (data && Array.isArray(data)) {
        console.log(`✅ ${data.length} ویدیو دریافت شد`)
        setVideos(data)
      } 
      else if (data && data.videos && Array.isArray(data.videos)) {
        console.log(`✅ ${data.videos.length} ویدیو دریافت شد`)
        setVideos(data.videos)
      }
      else if (data && typeof data === 'object') {

        console.log("📦 پاسخ آبجکت تک:", data)
        setVideos([data])
      }
      else {
        console.warn("⚠️ فرمت داده ناشناخته:", data)
        setVideos([])
      }
      
    } catch (error) {
      console.error("❌ خطا در دریافت ویدیوها:", error)
      setError("خطا در بارگذاری ویدیوها. لطفاً دوباره تلاش کنید.")
      setVideos([])
    } finally {
      setIsLoading(false)
      console.log("🏁 fetch پایان یافت")
    }
  }

  useEffect(() => {
    console.log("🔄 useEffect اجرا شد")
    fetchVideos()
  }, [refreshKey]) 

  const deleteVideo = async (videoId: string) => {
    if (!confirm("آیا از حذف این ویدیو مطمئنید؟ این عمل غیرقابل بازگشت است.")) return

    try {
      console.log("🗑️ در حال حذف ویدیو:", videoId)
      
      const response = await fetch(`/api/videos/${videoId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        console.log("✅ ویدیو حذف شد")
        alert("✅ ویدیو با موفقیت حذف شد")
        

        fetchVideos()
        

        
      } else {
        throw new Error("خطا در حذف ویدیو")
      }
    } catch (error) {
      console.error("❌ خطا در حذف ویدیو:", error)
      alert("❌ خطا در حذف ویدیو. لطفاً دوباره تلاش کنید.")
    }
  }

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return "نامشخص"
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return dateString
    }
  }


  const testAPI = async () => {
    console.log("🧪 شروع تست API...")
    try {
      const response = await fetch("/api/videos")
      const data = await response.json()
      console.log("🧪 نتیجه تست:", data)
      alert(`API کار می‌کند! ${Array.isArray(data) ? data.length : '1'} ویدیو found`)
    } catch (err) {
      console.error("🧪 تست شکست خورد:", err)
      alert("API مشکل دارد!")
    }
  }

  return (
    <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-6">
      {/* دکمه تست API */}
      <button 
        onClick={testAPI}
        className="mb-4 text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded"
      >
        تست API
      </button>

      {/* هدر بدون دکمه */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2">مدیریت ویدیوها</h3>
        <p className="text-sm text-[#a1a1aa]">
          ویدیوهای آموزشی، اجراها و نوازندگی‌ها را مدیریت کنید
        </p>
      </div>

      {/* نمایش خطا */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-red-400 font-medium">{error}</p>
          <button
            onClick={fetchVideos}
            className="mt-2 text-sm bg-red-500/20 hover:bg-red-500/30 text-red-300 px-3 py-1.5 rounded transition-colors"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      {/* حالت لودینگ */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#8a2be2] mb-4"></div>
          <p className="text-[#a1a1aa]">در حال بارگذاری ویدیوها...</p>
          <p className="text-xs text-gray-500 mt-2">refreshKey: {refreshKey}</p>
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-[#27272a] rounded-lg">
          <div className="w-16 h-16 bg-[#1e1b4b] rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="h-8 w-8 text-[#8a2be2]" />
          </div>
          <h4 className="text-lg font-medium mb-2">ویدیویی یافت نشد</h4>
          <p className="text-[#a1a1aa] mb-6 max-w-md mx-auto">
            هنوز ویدیویی در سیستم ثبت نشده است. اولین ویدیو را اضافه کنید.
          </p>
          <Link
            href="/admin/upload-video"
            className="inline-flex items-center gap-2 bg-[#8a2be2] hover:bg-[#7b1fa2] text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Plus className="h-4 w-4" />
            افزودن اولین ویدیو
          </Link>
        </div>
      ) : (
        <>
          {/* آمار */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#020c1b] border border-[#27272a] rounded-lg p-4">
              <p className="text-sm text-[#a1a1aa]">تعداد ویدیوها</p>
              <p className="text-2xl font-bold mt-1">{videos.length}</p>
            </div>
            <div className="bg-[#020c1b] border border-[#27272a] rounded-lg p-4">
              <p className="text-sm text-[#a1a1aa]">مجموع بازدیدها</p>
              <p className="text-2xl font-bold mt-1">
                {videos.reduce((sum, video) => sum + video.views, 0).toLocaleString()}
              </p>
            </div>
            <div className="bg-[#020c1b] border border-[#27272a] rounded-lg p-4">
              <p className="text-sm text-[#a1a1aa]">آخرین ویدیو</p>
              <p className="text-lg font-medium mt-1 truncate">
                {videos[0]?.title || "وجود ندارد"}
              </p>
            </div>
          </div>

          {/* لیست ویدیوها */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-medium text-[#a1a1aa]">ویدیوهای موجود:</h4>
              <button 
                onClick={() => setRefreshKey(prev => prev + 1)}
                className="text-xs bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded"
              >
                رفرش
              </button>
            </div>
            
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-[#020c1b] rounded-lg border border-[#27272a] hover:border-[#8a2be2]/50 transition-colors"
                >
                  {/* بخش اطلاعات */}
                  <div className="flex items-start gap-4 flex-1 mb-4 sm:mb-0">
                    {/* تامبنیل */}
                    <div className="relative w-20 h-20 rounded-md overflow-hidden bg-gradient-to-br from-[#1e1b4b] to-[#4c1d95] flex-shrink-0">
                      {video.thumbnail ? (
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = 'none'
                          }}
                        />
                      ) : null}
                      <div className={`absolute inset-0 flex items-center justify-center ${video.thumbnail ? 'bg-black/40' : ''}`}>
                        <Play className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* اطلاعات متن */}
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-lg mb-1 line-clamp-1">{video.title}</h5>
                      
                      {video.description && (
                        <p className="text-sm text-[#a1a1aa] mb-2 line-clamp-2">
                          {video.description}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap gap-4 mt-2">
                        <span className="text-xs text-[#6b7280] flex items-center gap-1.5">
                          <Eye className="h-3 w-3" />
                          {video.views.toLocaleString()} بازدید
                        </span>
                        <span className="text-xs text-[#6b7280]">
                          ⏱️ {formatDuration(video.duration)}
                        </span>
                        <span className="text-xs text-[#6b7280]">
                          📅 {formatDate(video.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* دکمه‌های عملیات */}
                  <div className="flex gap-2 self-end sm:self-center">
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 text-blue-400 hover:text-blue-300 hover:bg-blue-400/10 rounded-md transition-colors"
                      title="مشاهده ویدیو"
                    >
                      <Play className="h-4 w-4" />
                    </a>
                    <button
                      onClick={() => deleteVideo(video.id)}
                      className="p-2.5 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-md transition-colors"
                      title="حذف ویدیو"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}