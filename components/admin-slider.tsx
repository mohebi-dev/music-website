"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { Upload, Trash2, Edit, Save, X, Link as LinkIcon } from "lucide-react"

interface SliderImage {
  id: string
  title: string | null
  imageUrl: string
  link: string | null
  order: number
  active: boolean
}

export default function AdminSlider() {
  const [sliderImages, setSliderImages] = useState<SliderImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null)
  const [editMode, setEditMode] = useState<string | null>(null)
  const [editData, setEditData] = useState<{ title: string; link: string }>({ title: "", link: "" })

  
  const [formData, setFormData] = useState({
    title: "",
    link: "",
    order: 0
  })

  useEffect(() => {
    fetchSliderImages()
  }, [])

  const fetchSliderImages = useCallback(async () => {
    try {
      const response = await fetch("/api/slider")
      const data = await response.json()
      if (data.success) {
        setSliderImages(data.sliderImages)
      }
    } catch (error) {
      console.error("خطا در دریافت اسلایدها:", error)
    } finally {
      setLoading(false)
    }
  }, [])


  const positions = Array.from({ length: 6 }, (_, i) => i)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, position: number) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setSelectedPosition(position)

    const uploadFormData = new FormData()
    uploadFormData.append("image", file)
    uploadFormData.append("title", formData.title)
    uploadFormData.append("link", formData.link)
    uploadFormData.append("order", position.toString())

    try {
      const response = await fetch("/api/slider", {
        method: "POST",
        body: uploadFormData
      })

      const data = await response.json()

      if (data.success) {
        alert("اسلاید با موفقیت آپلود شد")
        fetchSliderImages()
        setFormData({ title: "", link: "", order: 0 })
      } else {
        alert(data.error || "خطا در آپلود اسلاید")
      }
    } catch (error) {
      console.error("خطا در آپلود:", error)
      alert("خطا در آپلود اسلاید")
    } finally {
      setUploading(false)
      setSelectedPosition(null)
      e.target.value = ""
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("آیا مطمئن هستید که می‌خواهید این اسلاید را حذف کنید؟")) {
      return
    }

    try {
      const response = await fetch(`/api/slider/${id}`, {
        method: "DELETE"
      })

      const data = await response.json()

      if (data.success) {
        alert("اسلاید با موفقیت حذف شد")
        fetchSliderImages()
      } else {
        alert(data.error || "خطا در حذف اسلاید")
      }
    } catch (error) {
      console.error("خطا در حذف:", error)
      alert("خطا در حذف اسلاید")
    }
  }

  const handleEdit = (image: SliderImage) => {
    setEditMode(image.id)
    setEditData({
      title: image.title || "",
      link: image.link || ""
    })
  }

  const handleSaveEdit = async (id: string) => {
    try {
      const response = await fetch(`/api/slider/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(editData)
      })

      const data = await response.json()

      if (data.success) {
        setEditMode(null)
        fetchSliderImages()
        alert("تغییرات ذخیره شد")
      } else {
        alert(data.error || "خطا در ذخیره تغییرات")
      }
    } catch (error) {
      console.error("خطا در ذخیره:", error)
      alert("خطا در ذخیره تغییرات")
    }
  }

  const handleCancelEdit = () => {
    setEditMode(null)
    setEditData({ title: "", link: "" })
  }

  if (loading) {
    return (
      <div className="bg-[#0a192f] p-8 rounded-lg border border-[#27272a]">
        <div className="text-white text-center">در حال بارگذاری...</div>
      </div>
    )
  }


  const positionMap = new Map<number, SliderImage>()
  sliderImages.forEach(image => {
    positionMap.set(image.order, image)
  })

  return (
    <div className="bg-[#0a192f] p-6 rounded-lg border border-[#27272a]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">مدیریت اسلایدر</h2>
        <div className="text-sm text-[#a1a1aa]">
          {sliderImages.length} / 6 اسلاید
        </div>
      </div>

      {/* فرم اطلاعات اسلاید جدید */}
      <div className="mb-6 p-4 bg-[#020c1b] rounded-lg border border-[#27272a]">
        <h3 className="text-lg font-medium text-white mb-3">اطلاعات اسلاید جدید</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-[#a1a1aa] mb-2">عنوان (اختیاری)</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 bg-[#020c1b] border border-[#27272a] rounded text-white text-sm"
              placeholder="مثال: کنسرت تابستانه"
            />
          </div>
          <div>
            <label className="block text-sm text-[#a1a1aa] mb-2">لینک (اختیاری)</label>
            <div className="flex items-center gap-2">
              <LinkIcon size={16} className="text-[#a1a1aa]" />
              <input
                type="text"
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                className="flex-1 px-3 py-2 bg-[#020c1b] border border-[#27272a] rounded text-white text-sm"
                placeholder="مثال: /concerts/summer"
              />
            </div>
          </div>
        </div>
        <p className="text-xs text-[#a1a1aa] mt-3">
          پس از انتخاب موقعیت، اطلاعات بالا برای اسلاید جدید اعمال می‌شود
        </p>
      </div>

      {/* گرید 6 تایی */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {positions.map((position) => {
          const image = positionMap.get(position)

          return (
            <div
              key={position}
              className={`relative border-2 rounded-lg overflow-hidden min-h-[150px] transition-all ${selectedPosition === position
                  ? "border-[#8a2be2] border-dashed"
                  : image
                    ? "border-[#27272a]"
                    : "border-dashed border-[#374151] hover:border-[#4b5563]"
                }`}
            >
              {/* نمایش اسلاید موجود */}
              {image ? (
                <>
                  <div className="relative h-32">
                    <Image
                      src={image.imageUrl}
                      alt={image.title || `اسلاید ${position + 1}`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      #{position + 1}
                    </div>
                  </div>

                  <div className="p-3">
                    {editMode === image.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editData.title}
                          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                          className="w-full px-2 py-1 text-xs bg-[#020c1b] border border-[#27272a] rounded text-white"
                          placeholder="عنوان"
                        />
                        <input
                          type="text"
                          value={editData.link}
                          onChange={(e) => setEditData({ ...editData, link: e.target.value })}
                          className="w-full px-2 py-1 text-xs bg-[#020c1b] border border-[#27272a] rounded text-white"
                          placeholder="لینک"
                        />
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleSaveEdit(image.id)}
                            className="flex-1 px-2 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded flex items-center justify-center gap-1"
                          >
                            <Save size={12} />
                            ذخیره
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="px-2 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="text-sm font-medium text-white truncate mb-1">
                          {image.title || `اسلاید ${position + 1}`}
                        </div>
                        {image.link && (
                          <div className="text-xs text-[#a1a1aa] truncate mb-2" title={image.link}>
                            <LinkIcon size={10} className="inline ml-1" />
                            {image.link}
                          </div>
                        )}
                        <div className="flex justify-between">
                          <button
                            onClick={() => handleEdit(image)}
                            className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded flex items-center gap-1"
                            title="ویرایش"
                          >
                            <Edit size={12} />
                          </button>
                          <button
                            onClick={() => handleDelete(image.id)}
                            className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded flex items-center gap-1"
                            title="حذف"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                /* آپلود جدید */
                <div className="h-full flex flex-col items-center justify-center p-4">
                  <div className="text-center mb-3">
                    <div className="text-3xl font-bold text-[#a1a1aa] mb-1">
                      #{position + 1}
                    </div>
                    <div className="text-xs text-[#a1a1aa]">
                      خالی
                    </div>
                  </div>

                  <label className="cursor-pointer">
                    <div className={`px-4 py-2 rounded flex items-center gap-2 text-sm transition-all ${uploading && selectedPosition === position
                        ? "bg-[#8a2be2]/20 text-[#8a2be2]"
                        : "bg-[#8a2be2] hover:bg-[#7a1bd2] text-white"
                      }`}>
                      <Upload size={16} />
                      {uploading && selectedPosition === position ? "در حال آپلود..." : "آپلود عکس"}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, position)}
                      disabled={uploading}
                    />
                  </label>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* راهنما */}
      <div className="mt-6 p-4 bg-[#020c1b] rounded-lg border border-[#27272a]">
        <h4 className="text-sm font-medium text-white mb-2">راهنمای مدیریت اسلایدر:</h4>
        <ul className="text-xs text-[#a1a1aa] space-y-1 list-disc pr-4">
          <li>اسلایدر 6 موقعیت ثابت دارد (از 1 تا 6)</li>
          <li>برای هر موقعیت فقط یک عکس می‌توانید آپلود کنید</li>
          <li>آپلود عکس جدید در یک موقعیت، عکس قبلی را جایگزین می‌کند</li>
          <li>می‌توانید برای هر اسلاید عنوان و لینک اختصاصی تنظیم کنید</li>
          <li>اسلایدر در صفحه اصلی، بالای بخش ویدیوها نمایش داده می‌شود</li>
        </ul>
      </div>
    </div>
  )
}