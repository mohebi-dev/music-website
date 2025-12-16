
"use client"

import { useState, useRef } from "react"
import { Upload, Link as LinkIcon, Image as ImageIcon, Clock, X } from "lucide-react"

export default function UploadVideo() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    url: "",
    thumbnail: "",
    duration: "",
  })


  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)

      reader.onload = (event) => {
        const img = new Image()
        img.src = event.target?.result as string

        img.onload = () => {
          const canvas = document.createElement('canvas')
          const ctx = canvas.getContext('2d')!


          const MAX_WIDTH = 400
          const MAX_HEIGHT = 225
          let width = img.width
          let height = img.height

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width
              width = MAX_WIDTH
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height
              height = MAX_HEIGHT
            }
          }

          canvas.width = width
          canvas.height = height
          ctx.drawImage(img, 0, 0, width, height)


          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7)
          resolve(compressedBase64)
        }
      }

      reader.onerror = reject
    })
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return


    if (!file.type.startsWith('image/')) {
      setError("لطفاً فقط تصویر انتخاب کنید (JPG, PNG)")
      return
    }


    if (file.size > 5 * 1024 * 1024) {
      setError("حجم تصویر نباید بیشتر از ۵ مگابایت باشد")
      return
    }

    setIsLoading(true)
    setError(null)

    try {

      const compressedBase64 = await compressImage(file)


      if (compressedBase64.length > 100000) { 
        setError("تصویر هنوز خیلی بزرگ است. لطفاً عکس کوچکتری انتخاب کنید.")
        return
      }

      setFormData(prev => ({ ...prev, thumbnail: compressedBase64 }))
      setPreviewImage(compressedBase64)

    } catch (err) {
      setError("خطا در پردازش تصویر")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const removeImage = () => {
    setFormData(prev => ({ ...prev, thumbnail: "" }))
    setPreviewImage(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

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

      let finalThumbnail = formData.thumbnail
      if (formData.thumbnail.startsWith('data:image/') && formData.thumbnail.length > 50000) {
        console.warn("عکس خیلی بزرگه، ذخیره نمی‌شود")
        finalThumbnail = ""
      }

      const response = await fetch("/api/videos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          url: formData.url,
          thumbnail: finalThumbnail || null,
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
      setPreviewImage(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }


      setTimeout(() => {
        window.location.reload()
      }, 1000)

    } catch (error) {
      console.error("خطا در آپلود ویدیو:", error)
      setError(error instanceof Error ? error.message : "خطا در آپلود ویدیو")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-6">
      {/* پیام‌ها */}
      {success && (
        <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
          <p className="text-green-400 text-sm">✅ ویدیو با موفقیت آپلود شد!</p>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-red-400 text-sm">❌ {error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* عنوان */}
        <div>
          <label className="block text-sm font-medium mb-2">
            عنوان ویدیو *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="عنوان ویدیو"
            className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#8a2be2]"
            required
            disabled={isLoading}
          />
        </div>

        {/* توضیحات */}
        <div>
          <label className="block text-sm font-medium mb-2">
            توضیحات
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="توضیحات ویدیو"
            rows={2}
            className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#8a2be2] resize-none"
            disabled={isLoading}
          />
        </div>

        {/* لینک ویدیو */}
        <div>
          <label className="block text-sm font-medium mb-2">
            لینک ویدیو *
          </label>
          <div className="relative">
            <input
              type="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              placeholder="https://aparat.com/v/..."
              className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-3 py-2.5 pl-10 focus:outline-none focus:border-[#8a2be2]"
              required
              disabled={isLoading}
            />
            <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#a1a1aa]" />
          </div>
        </div>

        {/* آپلود عکس با بهینه‌سازی */}
        <div>
          <label className="block text-sm font-medium mb-2">
            تصویر thumbnail (اختیاری)
          </label>

          <div className="space-y-3">
            {/* دکمه آپلود */}
            <div className="relative">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                id="thumbnail-upload"
                disabled={isLoading}
              />
              <label
                htmlFor="thumbnail-upload"
                className="flex items-center justify-center w-full bg-[#020c1b] border-2 border-dashed border-[#27272a] rounded-lg px-3 py-4 cursor-pointer hover:border-[#8a2be2] transition-colors disabled:opacity-50"
              >
                <div className="text-center">
                  <ImageIcon className="h-8 w-8 text-[#a1a1aa] mx-auto mb-2" /> {/* اینجا تغییر کرد */}
                  <p className="text-sm text-[#a1a1aa]">
                    انتخاب عکس (به صورت خودکار فشرده می‌شود)
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    سایز نهایی: ~400×225px • حجم کم
                  </p>
                </div>
              </label>
            </div>

            {/* پیش‌نمایش */}
            {previewImage && (
              <div className="relative">
                <div className="border border-[#27272a] rounded-lg overflow-hidden">
                  <img
                    src={previewImage}
                    alt="پیش‌نمایش thumbnail"
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    type="button"
                    onClick={removeImage}
                    className="bg-black/70 text-white p-1.5 rounded-full hover:bg-black/90 transition-colors"
                    title="حذف عکس"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  ✅ عکس بهینه‌شده و آماده آپلود
                </div>
              </div>
            )}

            {/* یا لینک دستی */}
            <div className="relative">
              <input
                type="url"
                name="thumbnail"
                value={formData.thumbnail.startsWith('data:') ? '' : formData.thumbnail}
                onChange={handleChange}
                placeholder="یا لینک تصویر اینترنتی"
                className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-3 py-2.5 pl-10 focus:outline-none focus:border-[#8a2be2]"
                disabled={isLoading || !!previewImage}
              />
              <ImageIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#a1a1aa]" />
            </div>
          </div>
        </div>

        {/* مدت زمان */}
        <div>
          <label className="block text-sm font-medium mb-2">
            مدت زمان (ثانیه)
          </label>
          <div className="relative">
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="360"
              className="w-full bg-[#020c1b] border border-[#27272a] rounded-lg px-3 py-2.5 pl-10 focus:outline-none focus:border-[#8a2be2]"
              disabled={isLoading}
            />
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#a1a1aa]" />
          </div>
        </div>

        {/* دکمه آپلود */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#8a2be2] hover:bg-[#7a1bd2] text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              در حال آپلود...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              آپلود ویدیو
            </>
          )}
        </button>
      </form>

      <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <p className="text-xs text-blue-300">
          💡 **نکته:** عکس‌ها به صورت خودکار فشرده و کوچک می‌شوند تا سرعت سایت کم نشود.
        </p>
      </div>
    </div>
  )
}