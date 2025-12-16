"use client"

import { useState } from "react"
import { Upload, Music, Image, Loader2 } from "lucide-react"
import { useSongs } from "@/contexts/song-context"


interface UploadSongProps {
  onSongUploaded?: () => void
}

export default function UploadSong({ onSongUploaded }: UploadSongProps) {

  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{
    success?: boolean
    message?: string
  }>({})

  const { refreshSongs } = useSongs()

  const [formData, setFormData] = useState({
    title: "",
    artist: "",
  })

  const [files, setFiles] = useState({
    audio: null as File | null,
    cover: null as File | null,
  })


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files: fileList } = e.target
    if (fileList && fileList[0]) {
      setFiles(prev => ({ ...prev, [name]: fileList[0] }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!files.audio || !formData.title || !formData.artist) {
      setUploadStatus({
        success: false,
        message: "لطفاً تمام فیلدهای الزامی را پر کنید"
      })
      return
    }

    setIsUploading(true)
    setUploadStatus({})

    try {
      const uploadData = new FormData()
      uploadData.append("title", formData.title)
      uploadData.append("artist", formData.artist)
      uploadData.append("file", files.audio)
      if (files.cover) {
        uploadData.append("cover", files.cover)
      }

      const response = await fetch("/api/songs/upload", {
        method: "POST",
        body: uploadData,
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "خطا در آپلود")
      }

      setUploadStatus({
        success: true,
        message: "آهنگ با موفقیت آپلود شد! لیست در حال بروزرسانی..."
      })

      refreshSongs()

      setFormData({ title: "", artist: "" })
      setFiles({ audio: null, cover: null })

      if (onSongUploaded) {
        onSongUploaded()
      }
    } catch (error: any) {
      setUploadStatus({
        success: false,
        message: error.message || "خطا در آپلود آهنگ"
      })
    } finally {
      setIsUploading(false)
    }
  }

  
  return (
    <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">آپلود آهنگ جدید</h2>

      {uploadStatus.message && (
        <div className={`mb-4 p-3 rounded-md ${uploadStatus.success
          ? "bg-green-800/20 border border-green-800 text-green-400"
          : "bg-red-800/20 border border-red-800 text-red-400"
          }`}>
          {uploadStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* عنوان و هنرمند */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 text-sm">عنوان آهنگ *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full bg-[#020c1b] border border-[#27272a] rounded-md p-3 focus:outline-none focus:border-[#8a2be2]"
              placeholder="عنوان آهنگ"
              required
            />
          </div>
          <div>
            <label className="block mb-2 text-sm">نام هنرمند *</label>
            <input
              type="text"
              name="artist"
              value={formData.artist}
              onChange={handleInputChange}
              className="w-full bg-[#020c1b] border border-[#27272a] rounded-md p-3 focus:outline-none focus:border-[#8a2be2]"
              placeholder="نام هنرمند"
              required
            />
          </div>
        </div>

        {/* فایل صوتی */}
        <div>
          <label className="block mb-2 text-sm">فایل صوتی *</label>
          <div className="border-2 border-dashed border-[#27272a] rounded-md p-6 text-center hover:border-[#8a2be2] transition-colors">
            <input
              type="file"
              name="audio"
              accept="audio/*"
              onChange={handleFileChange}
              className="hidden"
              id="audio-file"
              required
            />
            <label htmlFor="audio-file" className="cursor-pointer">
              <Music className="mx-auto mb-2 text-[#8a2be2]" size={32} />
              <p className="text-sm text-[#a1a1aa]">
                {files.audio ? files.audio.name : "فایل صوتی را انتخاب کنید"}
              </p>
              <p className="text-xs text-[#6b7280] mt-1">MP3, WAV, etc.</p>
            </label>
          </div>
        </div>

        {/* کاور */}
        <div>
          <label className="block mb-2 text-sm">تصویر کاور (اختیاری)</label>
          <div className="border-2 border-dashed border-[#27272a] rounded-md p-6 text-center hover:border-[#8a2be2] transition-colors">
            <input
              type="file"
              name="cover"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="cover-file"
            />
            <label htmlFor="cover-file" className="cursor-pointer">
              <Image className="mx-auto mb-2 text-[#8a2be2]" size={32} />
              <p className="text-sm text-[#a1a1aa]">
                {files.cover ? files.cover.name : "تصویر کاور را انتخاب کنید"}
              </p>
              <p className="text-xs text-[#6b7280] mt-1">JPG, PNG, etc.</p>
            </label>
          </div>
        </div>

        {/* دکمه آپلود */}
        <button
          type="submit"
          disabled={isUploading}
          className="w-full bg-[#8a2be2] hover:bg-[#7a1bd2] text-white py-3 px-6 rounded-md font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isUploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              در حال آپلود...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              آپلود آهنگ
            </>
          )}
        </button>
      </form>
    </div>
  )
}