'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

const categories = [
  { name: 'الوافل', image: 'https://i.pinimg.com/736x/1e/59/89/1e598991b88286e8a7e2925c8aeaacc6.jpg' },
  { name: 'الكريب', image: 'https://i.pinimg.com/736x/4e/8a/ff/4e8aff36d9929afaed81b72fea8b85e5.jpg' },
  { name: 'البان كيك', image: 'https://i.pinimg.com/736x/5b/aa/17/5baa17c8faf30bb1a94e563833b0830e.jpg' },
  { name: 'الآيس كريم', image: 'https://i.pinimg.com/736x/56/d4/de/56d4de99263f802800ea972e958c4ecc.jpg' },
  { name: 'سلطات الفواكه', image: 'https://i.pinimg.com/736x/0c/16/da/0c16da46963d06d7467779c537c5201e.jpg' },
  { name: 'المشروبات', image: 'https://i.pinimg.com/736x/e3/78/59/e378592766cf9f7b8a5e30aae5696355.jpg' },
];

export function CategoriesSection() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-primary/5">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
            تصفح حسب الفئة
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              whileHover={{ y: -10, rotate: 2 }}
              className="group"
            >
             <Link href="/menu">
  <div className="relative h-32 bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden border-2 border-transparent group-hover:border-primary">

    {/* Image full background */}
    <Image
      src={category.image}
      alt={category.name}
      fill
      className="object-cover"
    />

    {/* dark overlay for readability */}
    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all" />

    {/* text content */}
    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-white">
      <p className="font-bold text-sm text-center px-2 drop-shadow">
        {category.name}
      </p>
    </div>

    {/* arrow */}
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      whileHover={{ opacity: 1, x: 0 }}
      className="absolute left-3 top-1/2 -translate-y-1/2 z-10"
    >
      <ChevronLeft className="text-white" size={20} />
    </motion.div>

  </div>
</Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}