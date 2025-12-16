import Link from "next/link"
import { Phone, Mail, Instagram, Tv, Music, Youtube, MessageCircle, ArrowRight } from 'lucide-react'
import TourDates from "@/components/tour-dates"
import Features from "@/components/features"
import Gallery from "@/components/gallery"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"
import AnimatedHero from "@/components/animated-hero"
import MobileMenu from "@/components/mobile-menu"
import Slider from "@/components/slider"
import VideoSection from "@/components/video-section"


async function SongsSection() {
  let songs: any[] = []

  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/songs`, {
      cache: 'no-store'
    })
    if (response.ok) {
      const data = await response.json()
      songs = data.songs || []
    }
  } catch (error) {
    console.error('خطا در دریافت آهنگ‌ها:', error)
  }

  if (songs.length === 0) {
    const { songs: localSongs } = await import('@/data/songs')
    songs = localSongs
  }

  return (
    <section className="py-16 bg-[#020c1b]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">آهنگ‌ها</h2>
          <p className="text-[#a1a1aa] max-w-2xl mx-auto">
            جدیدترین آثار موسیقی
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {songs.map((song: any) => (
            <div
              key={song.id}
              className="bg-[#0a192f] border border-[#27272a] rounded-lg overflow-hidden hover:border-[#8a2be2] transition-colors group"
            >
              <div className="relative">
                <img
                  src={song.coverUrl || song.coverImage || "/placeholder.svg"}
                  alt={song.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Music className="text-white" size={32} />
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{song.title}</h3>
                <p className="text-[#a1a1aa] text-sm mb-3">{song.artist}</p>

                <Link
                  href={`/player/${song.id}`}
                  className="flex items-center gap-2 text-[#8a2be2] hover:text-[#7a1bd2] transition-colors text-sm"
                >
                  پخش آهنگ
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-darkBlue text-white" dir="rtl">
      <div className="bg-black py-1 md:py-2 px-4 flex justify-between items-center border-b border-zinc-800">
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-1 text-xs md:text-sm">
            <Phone size={12} className="md:w-4 md:h-4 text-zinc-400" />
            <span className="text-zinc-400 hidden sm:inline">+98 918 447 2390</span>
          </div>
          <div className="flex items-center gap-1 text-xs md:text-sm">
            <Mail size={12} className="md:w-4 md:h-4 text-zinc-400" />
            <span className="text-zinc-400 hidden md:inline">mehdiakbarirahim892300@gmail.com</span>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <Link href="https://wa.me/989356855949" aria-label="واتساپ" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={12} className="md:w-4 md:h-4 text-zinc-400 hover:text-[#25D366] transition-colors" />
          </Link>
          <Link href="https://www.youtube.com/@mehdiakbarirahim" aria-label="یوتیوب" target="_blank" rel="noopener noreferrer">
            <Youtube size={12} className="md:w-4 md:h-4 text-zinc-400 hover:text-[#FF0000] transition-colors" />
          </Link>
          <Link href="https://instagram.com/mehdiakbari__1999" aria-label="اینستاگرام" target="_blank" rel="noopener noreferrer">
            <Instagram size={12} className="md:w-4 md:h-4 text-zinc-400 hover:text-[#C13584] transition-colors" />
          </Link>
          <Link href="https://shorts.aparat.com/user/u_29355369/shorts" aria-label="آپارات" target="_blank" rel="noopener noreferrer">
            <Tv size={12} className="md:w-4 md:h-4 text-zinc-400 hover:text-[#FF0000] transition-colors" />
          </Link>
        </div>
      </div>

      {/* Main Navigation - فقط در موبایل کوچک‌تر */}
      <header className="bg-black sticky top-0 z-50 border-b border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-2 md:py-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Music size={20} className="md:w-6 md:h-6 text-white group-hover:text-purple transition-colors duration-300" />
              <span className="text-lg md:text-xl font-bold tracking-wider group-hover:text-purple transition-colors duration-300">
                نوای موسیقی
              </span>
            </Link>
            <nav className="hidden md:flex">
              <ul className="flex space-x-6 text-sm font-medium">
                <li><Link href="#contact" className="hover:text-[#8a2be2] transition-colors duration-300">اطلاعات تماس</Link></li>
                <li><Link href="#gallery" className="hover:text-[#8a2be2] transition-colors duration-300">گالری ویدیوها</Link></li>
                <li><Link href="#tour-dates" className="hover:text-[#8a2be2] transition-colors duration-300">آهنگ ها</Link></li> {/* جدید */}
                <li><Link href="#features" className="hover:text-[#8a2be2] transition-colors duration-300">لحظات اجرا</Link></li> {/* جدید */}
                <li><Link href="#testimonials" className="hover:text-[#8a2be2] transition-colors duration-300">نظرات</Link></li>
                <li><Link href="#hero" className="hover:text-[#8a2be2] transition-colors duration-300">خانه</Link></li>
              </ul>
            </nav>
            <MobileMenu />
          </div>
        </div>
      </header>

      <section id="hero" >
        <AnimatedHero />
      </section>

      {/* Tour Dates Section */}
      <section id="tour-dates">
        <TourDates />
      </section>

      {/* Features Section */}
      <section id="features" className="pb-8">
        <Features />
      </section>

      {/*  اسلایدر  */}
      <section className="pt-8">
        <Slider />
      </section>



      {/* Gallery Section */}
      <section id="gallery">
        <Gallery />
      </section>



      {/* Testimonials Section */}
      <section id="testimonials">
        <Testimonials />
      </section>

      {/* Footer */}
      <section id="contact">
        <Footer />
      </section>
    </div>
  )
}