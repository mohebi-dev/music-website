"use client"

import { Trash2, Play } from "lucide-react"
import { useSongs } from "@/contexts/song-context"

export default function AdminSongsList() {
  const { songs, refreshSongs, isLoading } = useSongs() 

  const deleteSong = async (songId: string) => {
    if (!confirm("آیا از حذف این آهنگ مطمئنید؟")) return

    try {
      const response = await fetch(`/api/songs/${songId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        refreshSongs() 
        alert("آهنگ با موفقیت حذف شد")
      }
    } catch (error) {
      console.error("خطا در حذف آهنگ:", error)
      alert("خطا در حذف آهنگ")
    }
  }

  if (isLoading) {
    return (
      <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-6">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8a2be2] mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-6">
      <h3 className="text-lg font-bold mb-4">آهنگ‌های موجود ({songs.length})</h3>
      
      {songs.length === 0 ? (
        <p className="text-[#a1a1aa] text-center py-8">هنوز آهنگی آپلود نشده است</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {songs.map((song) => (
            <div
              key={song.id}
              className="flex items-center justify-between p-3 bg-[#020c1b] rounded-md border border-[#27272a]"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-12 h-12 bg-[#8a2be2] rounded flex items-center justify-center">
                  <Play size={16} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{song.title}</h4>
                  <p className="text-sm text-[#a1a1aa]">{song.artist}</p>
                  <p className="text-xs text-[#6b7280]">
                  {song.downloads} دانلود • {song.createdAt ? new Date(song.createdAt).toLocaleDateString('fa-IR') : 'تاریخ نامعلوم'}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => deleteSong(song.id)}
                  className="p-2 text-red-400 hover:bg-red-400/20 rounded-md transition-colors"
                  title="حذف آهنگ"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}