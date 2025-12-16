
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Upload, Link as LinkIcon, Clock, AlertCircle, CheckCircle, Image as ImageIcon } from "lucide-react"

export default function UploadVideoPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    url: "",
    thumbnail: "", 
    duration: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    if (!formData.title.trim()) {
      setError("عنوان ویدیو الزامی است")
      setIsLoading(false)
      return
    }

    if (!formData.url.trim()) {
      setError("لینک ویدیو الزامی است")
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch("/api/videos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          url: formData.url,
          thumbnail: formData.thumbnail || null, 
          duration: formData.duration ? parseInt(formData.duration) : null,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "خطا در آپلود ویدیو")
      }

      setSuccess(true)
      setFormData({
        title: "",
        description: "",
        url: "",
        thumbnail: "",
        duration: "",
      })

      setTimeout(() => {
        router.push("/admin")
      }, 2000)

    } catch (error) {
      console.error("خطا در آپلود ویدیو:", error)
      setError(error instanceof Error ? error.message : "خطا در آپلود ویدیو")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-darkBlue text-white p-4 md:p-8">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8 md:mb-12">
          <button
            onClick={() => router.push("/admin")}
            className="flex items-center gap-2 text-[#a1a1aa] hover:text-white mb-6 transition-colors"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            بازگشت به پنل مدیریت
          </button>
          
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-[#8a2be2] to-[#4c1d95] rounded-xl">
              <Upload className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">آپلود ویدیو جدید</h1>
              <p className="text-[#a1a1aa]">
                ویدیوهای آموزشی، اجراها و نوازندگی‌ها را اضافه کنید
              </p>
            </div>
          </div>
        </div>

        {/* کارت فرم */}
        <div className="bg-[#0a192f] border border-[#27272a] rounded-2xl p-6 md:p-8">
          {/* نمایش پیام موفقیت */}
          {success && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <div>
                <p className="font-medium text-green-400">✅ ویدیو با موفقیت آپلود شد!</p>
                <p className="text-sm text-green-300/80 mt-1">
                  در حال بازگشت به پنل مدیریت...
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <div>
                <p className="font-medium text-red-400">❌ خطا در آپلود</p>
                <p className="text-sm text-red-300/80 mt-1">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                عنوان ویدیو <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="مثال: آموزش گیتار - قسمت اول"
                className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8a2be2] transition-colors"
                required
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                توضیحات (اختیاری)
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="توضیحات کامل درباره ویدیو..."
                rows={3}
                className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8a2be2] transition-colors resize-none"
                disabled={isLoading}
              />
            </div>

            {/* لینک ویدیو */}
            <div>
              <label className="block text-sm font-medium mb-2">
                لینک ویدیو <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <input
                  type="url"
                  name="url"
                  value={formData.url}
                  onChange={handleChange}
                  placeholder="https://www.aparat.com/v/..."
                  className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8a2be2] transition-colors pl-12"
                  required
                  disabled={isLoading}
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <LinkIcon className="h-5 w-5 text-[#a1a1aa]" />
                </div>
              </div>
              <p className="text-xs text-[#a1a1aa] mt-2">
                پشتیبانی از آپارات، YouTube، Vimeo و لینک مستقیم
              </p>
            </div>

            {/* thumbnail */}
            <div>
              <label className="block text-sm font-medium mb-2">
                تصویر thumbnail (اختیاری)
              </label>
              <div className="relative">
                <input
                  type="url"
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleChange}
                  placeholder="https://example.com/thumbnail.jpg"
                  className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8a2be2] transition-colors pl-12"
                  disabled={isLoading}
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <ImageIcon className="h-5 w-5 text-[#a1a1aa]" />
                </div>
              </div>
              <p className="text-xs text-[#a1a1aa] mt-2">
                برای نمایش بهتر، لینک تصویر thumbnail را وارد کنید
              </p>
            </div>

            {/* مدت زمان */}
            <div>
              <label className="block text-sm font-medium mb-2">
                مدت زمان (ثانیه) (اختیاری)
              </label>
              <div className="relative">
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="مثال: 360 (برای 6 دقیقه)"
                  min="0"
                  className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8a2be2] transition-colors pl-12"
                  disabled={isLoading}
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <Clock className="h-5 w-5 text-[#a1a1aa]" />
                </div>
              </div>
            </div>

            {/* دکمه‌ها */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-[#8a2be2] to-[#4c1d95] hover:from-[#7a1bd2] hover:to-[#3c1d75] text-white font-medium py-3.5 px-6 rounded-lg flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    در حال آپلود...
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    آپلود ویدیو
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => router.push("/admin")}
                disabled={isLoading}
                className="px-6 py-3.5 border border-[#27272a] text-[#a1a1aa] hover:text-white hover:border-[#8a2be2] rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                انصراف
              </button>
            </div>
          </form>
        </div>

        {/* فوتر */}
        <div className="mt-12 pt-6 border-t border-[#27272a] text-center text-sm text-[#a1a1aa]">
          <p>پنل مدیریت نوای موسیقی • بخش آپلود ویدیو</p>
          <p className="mt-1">کلیه حقوق برای سایت نوای موسیقی محفوظ است</p>
        </div>
      </div>
    </div>
  )
}