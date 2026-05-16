'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useCart } from '@/context/cart-context';
import { ShoppingCart } from 'lucide-react';

const bestSellers = [
  {
    id: 'crepe-roll',
    name: 'كريب رول',
    price: 45,
    image: '/images/bestseller-1.jpg',
    description: 'كريب بالشوكولاتة والفستق الحلبي',
  },
  {
    id: 'pizza-bourack',
    name: 'بيزا بوراك',
    price: 35,
    image: '/images/bestseller-2.jpg',
    description: 'بيزا بالجبن والزيتون الذهبية',
  },
  {
    id: 'om-zaki',
    name: 'بقجة أم زكي',
    price: 40,
    image: '/images/bestseller-3.jpg',
    description: 'حلوى مصرية تقليدية بالعسل والمكسرات',
  },
  {
    id: 'volcano',
    name: 'فولكانو',
    price: 50,
    image: '/images/bestseller-4.jpg',
    description: 'انفجار شوكولاتة درامي',
  },
  {
    id: 'nutella-waffle',
    name: 'وافل نوتيلا',
    price: 38,
    image: '/images/bestseller-5.jpg',
    description: 'وافل مقرمش بالنوتيلا والفستق',
  },
  {
    id: 'lotus-pancakes',
    name: 'بان كيك لوتس',
    price: 42,
    image: '/images/bestseller-6.jpg',
    description: 'بانكيك ناعم مع كريمة لوتس',
  },
];

export function BestSellersSection() {
  const { addItem } = useCart();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-full border border-primary/20 mb-4">
             الأفضل مبيعاً
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
            أفضل منتجاتنا
          </h2>
          <p className="text-lg text-foreground/60 text-balance">
            اختر من أشهر الحلويات التي يحبها عملاؤنا
          </p>
        </motion.div>

        {/* Products Grid */}
       <motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="grid grid-cols-2 lg:grid-cols-3 gap-1 sm:gap-2"
>
  {bestSellers.map((product) => (
    <motion.div
      key={product.id}
      variants={itemVariants}
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-[12px] bg-white border border-[#522a03]/10 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-44 sm:h-64 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">

        {/* Product Name */}
        <h3 className="text-sm sm:text-lg font-bold text-[#522a03] text-center mb-4 line-clamp-1">
          {product.name}
        </h3>

        {/* Bottom */}
        <div className="flex items-center justify-between gap-3">

          {/* Price */}
          <div className="text-[#df9b25] font-extrabold text-sm sm:text-lg">
            {product.price} EGP
          </div>

          {/* Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() =>
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
                image: product.image,
              })
            }
            className="flex items-center justify-center gap-2 rounded-[12px]  px-2 py-1 text-[#df9b25]  transition-all hover:bg-[#c98918]"
          >
            <ShoppingCart size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  ))}
</motion.div>
      </div>
    </section>
  );
}
