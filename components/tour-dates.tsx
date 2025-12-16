
"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"


interface Song {
  id: string;
  title: string;
  artist: string;
  fileUrl: string;
  coverImage: string;
  coverUrl?: string;
  duration?: string;
  createdAt?: string;
}


interface ApiResponse {
  songs?: Song[];
  message?: string;
}

export default function TourDates() {
  const [songs, setSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setError(null)
        const response = await fetch('/api/songs')
        
        if (!response.ok) {
          throw new Error(`خطا در دریافت داده‌ها: ${response.status}`)
        }
        
        const data: ApiResponse = await response.json()
        

        const songsData = data.songs || data || []
        

        const normalizedSongs = (songsData as any[]).map((song: any) => ({
          id: song.id,
          title: song.title,
          artist: song.artist,
          fileUrl: song.fileUrl,
          coverImage: song.coverImage || song.coverUrl || '/covers/default-cover.jpg',
          duration: song.duration,
          createdAt: song.createdAt
        }))
        
        setSongs(normalizedSongs)
        
      } catch (error) {
        console.error('Error fetching songs:', error)
        setError('خطا در بارگذاری آهنگ‌ها')
        

        try {
          const { songs: localSongs } = await import('@/data/songs')
          setSongs(localSongs as Song[])
        } catch (fallbackError) {
          console.error('Fallback also failed:', fallbackError)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchSongs()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  if (loading) {
    return (
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">در حال بارگذاری آهنگ‌ها...</div>
        </div>
      </section>
    )
  }

  if (error && songs.length === 0) {
    return (
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4">
          <div className="text-center text-red-400">{error}</div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-navy">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl font-bold mb-10 text-center text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          آهنگ‌های موجود
        </motion.h2>
        
        {error && (
          <div className="bg-yellow-500/20 border border-yellow-500 rounded-lg p-4 mb-6 text-yellow-300 text-center">
            ⚠️ {error} - نمایش داده‌های آفلاین
          </div>
        )}

        <motion.div
          className="grid grid-cols-4 gap-3 sm:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {songs.map((song) => (
            <motion.div
              key={song.id}
              className="bg-black/90 backdrop-blur-sm border border-indigo-500 rounded-lg p-3 sm:p-4 lg:p-6 flex flex-col hover:border-indigo-300 transition-colors min-h-[140px]"
              variants={itemVariants}
            >
              <div className="text-xs sm:text-sm text-zinc-500 mb-1 sm:mb-2">
                جدیدترین اثر
              </div>
              <h3 className="text-sm sm:text-base lg:text-xl font-bold mb-1 text-white line-clamp-2 leading-tight">
                {song.title}
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm mb-2 sm:mb-4 line-clamp-1">
                {song.artist}
              </p>

              <motion.div className="mt-auto" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href={`/player/${song.id}`}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 px-3 sm:py-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 inline-block text-center w-full"
                >
                  پخش و دانلود
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}