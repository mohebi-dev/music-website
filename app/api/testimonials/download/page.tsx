import prisma from "@/lib/prisma"
import { songs } from "@/data/songs"
import type { Song } from "@/types/song.d"
import MusicPlayer from "@/components/music-player"

interface PlayerPageProps {
  params: { id: string }
}

export default async function PlayerPage({ params }: PlayerPageProps) {
  // جستجو در دیتابیس
  const dbSong = await prisma.song.findUnique({
    where: { id: params.id },
  })

  // جستجو در آرایه محلی اگر در دیتابیس نبود
  const localSong = songs.find((s) => s.id === params.id)

  // ادغام نتایج
  const song: Song | undefined = dbSong
    ? {
        ...dbSong,
        coverImage: dbSong.coverUrl || "",
      }
    : localSong

  if (!song) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black flex items-center justify-center p-4">
        <div className="bg-red-500/20 backdrop-blur-md rounded-xl border border-red-500/30 p-8 text-center">
          <h2 className="text-2xl font-bold text-red-400 mb-2">آهنگ پیدا نشد!</h2>
          <p className="text-gray-300">آهنگ مورد نظر در دیتابیس یا فایل‌های محلی موجود نیست.</p>
        </div>
      </div>
    )
  }

  // رندر کردن کامپوننت MusicPlayer با اطلاعات آهنگ
  return <MusicPlayer song={song} />
}
