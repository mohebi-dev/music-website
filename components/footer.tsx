"use client"

import Link from "next/link"
import { Instagram, Youtube, Tv, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from "framer-motion"

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <footer className="bg-black border-t border-zinc-800">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <motion.div
          className="grid grid-cols-4 gap-3 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* درباره ما */}
          <motion.div variants={itemVariants} className="text-right">
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-3">درباره ما</h3>
            <p className="text-zinc-400 text-xs sm:text-sm mb-2 sm:mb-3 leading-relaxed">
              دنیایی خاص برای هنرمندان، با عشق به موسیقی و علاقه مند به ساختن لحظات مهم زندگی شما عزیزان.
            </p>
            <div className="flex gap-1 sm:gap-2">
              <Link href="https://www.instagram.com/mehdiakbari__1999" target="_blank" className="bg-zinc-800 p-1 sm:p-2 rounded hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all">
                <Instagram className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </Link>
              <Link href="https://www.youtube.com/@mehdiakbarirahim" target="_blank" className="bg-zinc-800 p-1 sm:p-2 rounded hover:bg-[#FF0000] transition-all">
                <Youtube className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </Link>
              <Link href="https://shorts.aparat.com/user/u_29355369/shorts" target="_blank" className="bg-zinc-800 p-1 sm:p-2 rounded hover:bg-[#FF0000] transition-all">
                <Tv className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </Link>
              <Link href="https://wa.me/989356855949" target="_blank" className="bg-zinc-800 p-1 sm:p-2 rounded hover:bg-[#25D366] transition-all">
                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </Link>
            </div>
          </motion.div>

          {/* لینک‌های سریع */}
          <motion.div variants={itemVariants} className="text-right">
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-3">لینک‌های سریع</h3>
            <ul className="space-y-1 text-zinc-400 text-xs sm:text-sm">
              <li><Link href="#hero" className="hover:text-purple transition-colors">خانه</Link></li>
              <li><Link href="#testimonials" className="hover:text-purple transition-colors">نظرات</Link></li>
              <li><Link href="#tour-dates" className="hover:text-purple transition-colors">دانلود ها</Link></li>
              <li><Link href="#gallery" className="hover:text-purple transition-colors">ویدیوها</Link></li>
              <li><Link href="#gallery" className="hover:text-purple transition-colors">لحظات اجرا</Link></li>
              <li><Link href="#contact" className="hover:text-purple transition-colors">تماس</Link></li>
            </ul>
          </motion.div>

          {/* آخرین اخبار */}
          <motion.div variants={itemVariants} className="text-right">
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-3">آخرین اخبار</h3>
            <div className="space-y-1 text-xs sm:text-sm">
              <div>
                <Link href="#" className="text-zinc-400 hover:text-purple transition-colors block">
                  آهنگ جدید (به زودی)
                  <p className="text-zinc-500 text-xs mt-1">2025</p>
                </Link>
              </div>
              <div>
                <Link href="#" className="text-zinc-400 hover:text-purple transition-colors block">
                  بلیط‌های رزروی
                  <p className="text-zinc-500 text-xs mt-1">2025</p>
                </Link>
              </div>
              <div>
                <Link href="#" className="text-zinc-400 hover:text-purple transition-colors block">
                  موزیک ویدیو جدید
                  <p className="text-zinc-500 text-xs mt-1">2025</p>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* اطلاعات تماس */}
          <motion.div variants={itemVariants} className="text-right">
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-3">تماس با ما</h3>
            <ul className="space-y-1 text-zinc-400 text-xs sm:text-sm">
              <li className="flex items-center gap-1 sm:gap-2">
                <MapPin size={12} className="sm:w-4 sm:h-4 text-purple flex-shrink-0" />
                <span>ایران، همدان</span>
              </li>
              <li className="flex items-center gap-1 sm:gap-2">
                <Phone size={12} className="sm:w-4 sm:h-4 text-purple flex-shrink-0" />
                <span>+989184472390</span>
              </li>
              <li className="flex items-center gap-1 sm:gap-2">
                <Mail size={12} className="sm:w-4 sm:h-4 text-purple flex-shrink-0" />
                <span className="break-all">mehdiakbarirahim892300@gmail.com</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-t border-zinc-800 py-3 sm:py-4">
        <div className="container mx-auto px-4 text-center text-zinc-500 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} تمامی حقوق برای سایت موسیقی محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}