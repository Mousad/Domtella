'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-dessert.jpg"
          alt="DomTella Dessert"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
      </div>

      {/* Floating Glow */}
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-24 left-10 w-44 h-44 rounded-full bg-[#df9b25]/20 blur-3xl z-10"
      />

      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-[#522a03]/30 blur-3xl z-10"
      />

      {/* Content */}
      <div className="relative z-20 flex h-full items-center justify-center px-4 pt-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-xl">
              🍫 أحلى تجربة حلويات
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight text-white mb-6"
          >
            أحلى الحلويات
            <span className="block text-[#df9b25]">
              تبدأ من هنا
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mb-10 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-white/80"
          >
            نكهات غنية، شوكولاتة ذائبة، وتجربة فاخرة لا تُنسى
          </motion.p>

          {/* Buttons */}
         <motion.div
  variants={itemVariants}
  className="flex w-full items-center justify-center gap-3 mt-8"
>
  <Link href="/menu" className="w-[48%] sm:w-auto">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="w-full rounded-[6px] bg-[#df9b25] px-4 py-3 text-sm sm:text-base font-bold text-white shadow-2xl transition-all hover:bg-[#c98918]"
    >
      اطلب
    </motion.button>
  </Link>

  <Link href="/menu" className="w-[40%] sm:w-auto">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="w-full rounded-[8px] border border-white/30 bg-white/10 px-2 py-2 text-sm sm:text-base font-bold text-white backdrop-blur-xl transition-all hover:bg-white/20"
    >
      المنيو
    </motion.button>
  </Link>
</motion.div>

         
          
        </motion.div>
      </div>
    </section>
  );
}