export interface Song {
    id: string;
    title: string;
    artist: string;
    fileUrl: string;
    coverImage?: string;
    coverUrl?: string | null; 
    duration?: string | null;
    downloads?: number;
    createdAt?: Date;
  }
  