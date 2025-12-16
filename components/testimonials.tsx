"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare } from "lucide-react"

interface Testimonial {
  id: string
  name: string
  role?: string
  image?: string
  message: string
  rating: number
  email?: string
  approved: boolean
  createdAt: string
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    rating: 0,
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    success?: boolean
    message?: string
  }>({})
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch("/api/testimonials")
        const data = await response.json()
        if (response.ok && data.testimonials) {
          setTestimonials(data.testimonials)
        }
      } catch (error) {
        console.error("Error fetching testimonials:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchTestimonials()
  }, [])

  const defaultTestimonials = [
    {
      id: "1",
      name: "سارا محمدی",
      role: "خواننده",
      image: "/placeholder.svg",
      message: "قالب فوق‌العاده‌ای برای نمایش آثار موسیقی",
      rating: 5,
      approved: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "علی رضایی",
      role: "نوازنده",
      image: "/placeholder.svg",
      message: "طراحی زیبا و امکانات کاربردی",
      rating: 4,
      approved: true,
      createdAt: new Date().toISOString(),
    },
  ]

  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === displayTestimonials.length - 1 ? 0 : prev + 1))
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? displayTestimonials.length - 1 : prev - 1))
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleRatingClick = (rating: number) => {
    setFormData((prev) => ({ ...prev, rating }))
    if (errors.rating) {
      setErrors((prev) => ({ ...prev, rating: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    if (!formData.name.trim()) newErrors.name = "نام الزامی است"
    if (!formData.email.trim()) {
      newErrors.email = "ایمیل الزامی است"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "ایمیل معتبر نیست"
    }
    if (!formData.message.trim()) newErrors.message = "پیام الزامی است"
    if (formData.rating === 0) newErrors.rating = "امتیاز الزامی است"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "خطا در ارسال")

      setFormData({ name: "", email: "", message: "", rating: 0 })
      setSubmitStatus({ success: true, message: "نظر شما ثبت شد" })

      const refreshResponse = await fetch("/api/testimonials")
      const refreshData = await refreshResponse.json()
      if (refreshResponse.ok && refreshData.testimonials) {
        setTestimonials(refreshData.testimonials)
      }
    } catch (error: any) {
      setSubmitStatus({ success: false, message: error.message || "خطا در ارسال" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-12 bg-[#020c1b]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-2">نظرات کاربران</h2>
          <p className="text-[#a1a1aa] text-sm mb-4">تجربیات کاربران از خدمات ما</p>
        </motion.div>

        {/* Testimonials Slider-*/}
        <div className="relative max-w-2xl mx-auto">
          {isLoading ? (
            <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-6 flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-[#8a2be2]"></div>
            </div>
          ) : displayTestimonials.length > 0 ? (
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0a192f] border border-[#27272a] rounded-lg p-4 relative"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={displayTestimonials[activeIndex].image || "/placeholder.svg"}
                    alt={displayTestimonials[activeIndex].name}
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#a1a1aa] mb-2 line-clamp-2 leading-relaxed">
                    {displayTestimonials[activeIndex].message}
                  </p>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={
                          i < displayTestimonials[activeIndex].rating
                            ? "text-[#8a2be2] fill-[#8a2be2]"
                            : "text-[#27272a]"
                        }
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm">{displayTestimonials[activeIndex].name}</h4>
                    <span className="text-xs text-[#a1a1aa]">•</span>
                    <p className="text-xs text-[#a1a1aa]">{displayTestimonials[activeIndex].role || "کاربر"}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-6 text-center">
              <p className="text-[#a1a1aa] text-sm">هنوز نظری ثبت نشده است</p>
            </div>
          )}

          {displayTestimonials.length > 1 && (
            <div className="flex justify-center mt-3 gap-1">
              <button
                onClick={prevTestimonial}
                className="bg-[#0a192f] border border-[#27272a] p-1 rounded hover:bg-[#8a2be2] transition-colors"
              >
                <ChevronRight size={14} />
              </button>
              <button
                onClick={nextTestimonial}
                className="bg-[#0a192f] border border-[#27272a] p-1 rounded hover:bg-[#8a2be2] transition-colors"
              >
                <ChevronLeft size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Submit Form  */}
        <motion.div
          className="mt-8 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-4">
            <h3 className="text-lg font-bold mb-3 text-center">ثبت نظر جدید</h3>

            {submitStatus.message && (
              <div className={`mb-3 p-2 rounded text-xs ${
                submitStatus.success ? "bg-green-800/20 text-green-400" : "bg-red-800/20 text-red-400"
              }`}>
                {submitStatus.message}
              </div>
            )}

            <form className="space-y-3" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-[#020c1b] border ${
                      errors.name ? "border-red-500" : "border-[#27272a]"
                    } rounded p-2 text-xs focus:outline-none focus:border-[#8a2be2]`}
                    placeholder="نام"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-[#020c1b] border ${
                      errors.email ? "border-red-500" : "border-[#27272a]"
                    } rounded p-2 text-xs focus:outline-none focus:border-[#8a2be2]`}
                    placeholder="ایمیل"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div>
                <div className="flex gap-1 justify-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRatingClick(star)}
                      className={`${
                        formData.rating >= star ? "text-[#8a2be2]" : "text-[#27272a]"
                      } hover:text-[#8a2be2] transition-colors`}
                    >
                      <Star size={16} className={formData.rating >= star ? "fill-[#8a2be2]" : ""} />
                    </button>
                  ))}
                </div>
                {errors.rating && <p className="mt-1 text-xs text-red-500 text-center">{errors.rating}</p>}
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={2}
                  className={`w-full bg-[#020c1b] border ${
                    errors.message ? "border-red-500" : "border-[#27272a]"
                  } rounded p-2 text-xs focus:outline-none focus:border-[#8a2be2]`}
                  placeholder="نظر خود را بنویسید..."
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#8a2be2] hover:bg-[#7a1bd2] text-white py-2 rounded text-xs font-medium transition-colors disabled:opacity-70"
              >
                {isSubmitting ? "در حال ارسال..." : "ارسال نظر"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}