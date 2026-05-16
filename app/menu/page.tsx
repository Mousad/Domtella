'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/product-card';
import { categories, menuItems } from '@/lib/products-data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('special');

  const currentProducts = menuItems[activeCategory] || [];

  return (
    <div className="bg-background text-white min-h-screen">
      {/* Page Header */}
      <section className="py-22 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/50 to-background border-b border-primary/10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto text-center space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              قائمة الطعام
            </span>
          </h1>
          <p className="text-lg text-[#522a03] max-w-2xl mx-auto">
            استكشف مجموعتنا الفاخرة من الحلويات والمشروبات
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-2 md:gap-3 mb-12 justify-center"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 md:px-2 py-2 md:py-3 rounded-[6px] font-semibold transition-all text-sm md:text-base ${
                  activeCategory === category.id
                    ? 'bg-primary text-secondary shadow-lg shadow-primary/50'
                    : 'bg-muted/50 text-[#522a03] hover:bg-muted border border-primary/20'
                }`}
              >
                {category.nameAr}
              </motion.button>
            ))}
          </motion.div>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2"
            >
              {currentProducts.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} featured />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
