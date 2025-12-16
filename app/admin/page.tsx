"use client"

import { useState } from "react"
import UploadSong from "@/components/upload-song"
import AdminSongsList from "@/components/admin-songs-list"
import AdminVideosList from "@/components/admin-videos-list"
import UploadVideo from "@/components/upload-video"
import AdminSlider from "@/components/admin-slider" 

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<"songs" | "videos" | "slider">("songs")

  return (
    <div className="min-h-screen bg-darkBlue text-white p-8">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-8">پنل مدیریت نوای موسیقی</h1>

        {/* تب‌های مدیریت */}
        <div className="flex border-b border-[#27272a] mb-8 overflow-x-auto">
          <button
            className={`px-6 py-3 font-medium text-lg whitespace-nowrap ${activeTab === "songs" ? "border-b-2 border-[#8a2be2] text-[#8a2be2]" : "text-[#a1a1aa] hover:text-white"}`}
            onClick={() => setActiveTab("songs")}
          >
            مدیریت آهنگ‌ها
          </button>
          <button
            className={`px-6 py-3 font-medium text-lg whitespace-nowrap ${activeTab === "videos" ? "border-b-2 border-[#8a2be2] text-[#8a2be2]" : "text-[#a1a1aa] hover:text-white"}`}
            onClick={() => setActiveTab("videos")}
          >
            مدیریت ویدیوها
          </button>
          <button
            className={`px-6 py-3 font-medium text-lg whitespace-nowrap ${activeTab === "slider" ? "border-b-2 border-[#8a2be2] text-[#8a2be2]" : "text-[#a1a1aa] hover:text-white"}`}
            onClick={() => setActiveTab("slider")}
          >
            مدیریت اسلایدر
          </button>
        </div>

        {/* محتوای تب‌ها */}
        {activeTab === "songs" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">آپلود آهنگ جدید</h2>
              <UploadSong />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">مدیریت آهنگ‌ها</h2>
              <AdminSongsList />
            </div>
          </div>
        ) : activeTab === "videos" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">آپلود ویدیو جدید</h2>
              <UploadVideo />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">مدیریت ویدیوها</h2>
              <AdminVideosList />
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-6">مدیریت اسلایدر صفحه اصلی</h2>
            <AdminSlider />
          </div>
        )}
      </div>
    </div>
  )
}