"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Song } from '@/types/song.d'

interface SongContextType {
  songs: Song[]
  refreshSongs: () => void
  isLoading: boolean
}

const SongContext = createContext<SongContextType | undefined>(undefined)

export function SongProvider({ children }: { children: React.ReactNode }) {
  const [songs, setSongs] = useState<Song[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const refreshSongs = async () => {
    try {
      const response = await fetch('/api/songs')
      const data = await response.json()
      
      if (response.ok) {
        setSongs(data.songs || [])
      }
    } catch (error) {
      console.error('خطا در دریافت آهنگ‌ها:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    refreshSongs()
  }, [])

  return (
    <SongContext.Provider value={{ songs, refreshSongs, isLoading }}>
      {children}
    </SongContext.Provider>
  )
}

export function useSongs() {
  const context = useContext(SongContext)
  if (context === undefined) {
    throw new Error('useSongs must be used within a SongProvider')
  }
  return context
}