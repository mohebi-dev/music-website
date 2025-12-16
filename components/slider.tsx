"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronRight, ChevronLeft } from "lucide-react"
import Link from "next/link"

interface SliderImage {
  id: string
  title: string | null
  imageUrl: string
  link: string | null
  order: number
}

export default function Slider() {
  const [sliderImages, setSliderImages] = useState<SliderImage[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSliderImages()
  }, [])

  const fetchSliderImages = async () => {
    try {
      const response = await fetch("/api/slider")
      const data = await response.json()
      if (data.success) {
        setSliderImages(data.sliderImages)
      }
    } catch (error) {
      console.error("خطا در دریافت اسلایدها:", error)
    } finally {
      setLoading(false)
    }
  }

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === sliderImages.length - 1 ? 0 : prev + 1
    )
  }

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? sliderImages.length - 1 : prev - 1
    )
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }


  useEffect(() => {
    if (sliderImages.length <= 1) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [sliderImages.length, currentSlide])

  if (loading) {
    return (
      <div className="h-[280px] md:h-[450px] bg-[#0a192f] flex items-center justify-center">
        <div className="text-white">در حال بارگذاری اسلایدر...</div>
      </div>
    )
  }

  if (sliderImages.length === 0) {
    return (
      <div className="h-[280px] md:h-[450px] bg-[#0a192f] flex items-center justify-center">
        <div className="text-[#a1a1aa] text-center">
          <p>هنوز اسلایدی اضافه نشده است</p>
          <p className="text-sm mt-2">لطفاً از پنل ادمین اسلاید اضافه کنید</p>
        </div>
      </div>
    )
  }

  return (
    <section className="py-8 md:py-12 bg-gradient-to-b from-[#020c1b] to-darkBlue">
      <div className="container mx-auto px-4">
        <div className="relative rounded-xl overflow-hidden shadow-2xl h-[280px] md:h-[450px]">
          {/* Slides */}
          {sliderImages.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
            >
              {slide.link ? (
                <Link href={slide.link} className="block w-full h-full">
                  <div className="relative w-full h-full">
                    <Image
                      src={slide.imageUrl}
                      alt={slide.title || `اسلاید ${index + 1}`}
                      fill
                      className="object-cover"
                      priority={index === 0}
                      sizes="(max-width: 768px) 100vw, 1200px"
                    />
                    {slide.title && (
                      <div className="absolute bottom-4 right-4 p-3 max-w-[70%]">
                        <h3 className="text-sm md:text-base lg:text-lg font-bold text-white text-right">
                          {slide.title}
                        </h3>
                      </div>
                    )}
                  </div>
                </Link>
              ) : (
                <div className="relative w-full h-full">
                  <Image
                    src={slide.imageUrl}
                    alt={slide.title || `اسلاید ${index + 1}`}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, 1200px"
                  />
                  {slide.title && (
                    <div className="absolute bottom-4 right-4 p-3 max-w-[70%]">
                      <h3 className="text-sm md:text-base lg:text-lg font-bold text-white text-right">
                        {slide.title}
                      </h3>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Navigation buttons */}
          {sliderImages.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-1.5 md:p-2 rounded-full transition-all z-20"
                aria-label="اسلاید قبلی"
              >
                <ChevronLeft size={20} className="md:w-6 md:h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-1.5 md:p-2 rounded-full transition-all z-20"
                aria-label="اسلاید بعدی"
              >
                <ChevronRight size={20} className="md:w-6 md:h-6" />
              </button>
            </>
          )}

          {/* Dots indicator */}
          {sliderImages.length > 1 && (
            <div className="absolute bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2 z-20">
              {sliderImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all ${index === currentSlide
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/70"
                    }`}
                  aria-label={`برو به اسلاید ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}