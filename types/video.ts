
export interface Video {
    id: string
    title: string
    description: string | null
    url: string
    thumbnail: string | null
    duration: number | null
    views: number
    createdAt: string
    updatedAt: string
  }