"use client"

import { Music, Headphones, Radio, Mic2 } from 'lucide-react'
import { motion } from "framer-motion"

export default function Features() {
  const features = [
    {
      icon: <Music className="w-6 h-6 sm:w-7 sm:h-7 text-[#8a2be2]" />,
      title: "تولید موسیقی",
      description: "خدمات حرفه‌ای تولید موسیقی برای هنرمندان و گروه‌ها.",
    },
    {
      icon: <Headphones className="w-6 h-6 sm:w-7 sm:h-7 text-[#8a2be2]" />,
      title: "مهندسی صدا",
      description: "مهندسی صدا و مسترینگ با کیفیت بالا برای آهنگ‌های شما.",
    },
    {
      icon: <Radio className="w-6 h-6 sm:w-7 sm:h-7 text-[#8a2be2]" />,
      title: "اجرای زنده",
      description: "اجراهای زنده خیره‌کننده با تجهیزات حرفه‌ای.",
    },
    {
      icon: <Mic2 className="w-6 h-6 sm:w-7 sm:h-7 text-[#8a2be2]" />,
      title: "همنوازی هنری",
      description: "همکاری با گروه های موسیقی.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-8 bg-[#020c1b]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xl font-bold mb-2">دلایل انتخاب ما</h2>
          <p className="text-[#a1a1aa] text-xs max-w-2xl mx-auto">
            قالب ما همه چیزهایی که موسیقی‌دانان برای نمایش استعدادشان و ارتباط با طرفداران نیاز دارند را فراهم می‌کند.
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-4 gap-2 sm:gap-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="text-center"
              variants={itemVariants}
              whileHover={{ y: -3, transition: { duration: 0.3 } }}
            >
              <motion.div
                className="mb-1 sm:mb-2 flex justify-center"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xs font-bold mb-1 leading-tight">{feature.title}</h3>
              <p className="text-[#a1a1aa] text-[10px] sm:text-xs leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}