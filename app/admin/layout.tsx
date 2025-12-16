import { SongProvider } from "@/contexts/song-context"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SongProvider>
      {children}
    </SongProvider>
  )
}