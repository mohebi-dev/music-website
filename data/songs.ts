import type { Song } from "@/types/song.d"

export const songs: Song[] = [
  {
    id: "1",
    title: "مهمون",
    artist: "هایده",
    fileUrl: "/songs/song2.mp3",  
    coverImage: "/covers/cover1.jpg",
  },

  {
    id: "2",
    title: "عشق منی تو",
    artist: "حمیرا",
    fileUrl: "/songs/song1.mp3", 
    coverImage: "/covers/hamira2-cover.jpg",
  },
  {
    id: "3",
    title: "دلم میخواد بازم بیای...",
    artist: "مهستی",
    fileUrl: "/songs/song1.mp3", 
    coverImage: "/covers/mahasti-cover.jpg",
  },
  {
    id: "4",
    title: "همزبونم باش",
    artist: "حمیرا",
    fileUrl: "/songs/song2.mp3", 
    coverImage: "/covers/hamira-cover.jpg",
  },
] as const

