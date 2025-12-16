"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function AnimatedHero() {
  return (
    <section className="relative h-[40vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/-2147483648_-214646.jpg-Tyfk5SktTnGWivqoHlhPVskBzwVGnj.jpeg"
          alt="نوازنده در حال اجرا روی صحنه"
          fill
          className="object-cover brightness-50"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-black/30 z-10"></div>
      <div className="relative z-20 text-center px-4">
        <motion.div
          className="mb-4 md:mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <svg
            width="60"
            height="60"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto"
          >
            <motion.path
              d="M60 0L112.5 90H7.5L60 0Z"
              stroke="white"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <motion.path
              d="M60 30L90 90H30L60 30Z"
              stroke="white"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
            />
            <motion.circle
              cx="60"
              cy="60"
              r="5"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
            />
            <motion.circle
              cx="60"
              cy="15"
              r="5"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.7 }}
            />
            <motion.circle
              cx="30"
              cy="80"
              r="5"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.9 }}
            />
            <motion.circle
              cx="90"
              cy="80"
              r="5"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 2.1 }}
            />
          </svg>
        </motion.div>
        <motion.h1
          className="text-xl md:text-6xl font-bold tracking-wider mb-2 md:mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          صفحه ای برای علاقه مندان به موسیقی
        </motion.h1>
        <motion.p
          className="text-xs md:text-xl text-zinc-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          سایتی برای گروه‌های موسیقی، خوانندگان و نوازندگان حرفه‌ای
        </motion.p>
      </div>
    </section>
  )
}