'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };

  if (featured) {
    return (
    <motion.div
  whileHover={{ y: -6 }}
  className="group relative bg-white rounded-[12px] overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-primary/10"
>

  {/* Image */}
  <div className="relative h-40 sm:h-60 overflow-hidden bg-muted">

    <Image
      src={product.image || '/images/placeholder.jpg'}
      alt={product.nameAr}
      fill
      className="object-cover group-hover:scale-105 transition-transform duration-500"
    />

    {/* overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

    {/* Floating Actions */}
   

  </div>

  {/* Content */}
  <div className="p-4">

    {/* title */}
    <h3 className="font-bold text-base sm:text-lg text-[#522a03] mb-3 line-clamp-1 group-hover:text-primary transition-colors">
      {product.nameAr}
    </h3>

    {/* bottom */}
    <div className="flex items-center justify-between">

      {/* price */}
      <span className="text-xl font-extrabold text-primary">
        {product.price} ج.م
      </span>

      {/* cart */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={handleAddToCart}
        className="w-11 h-11 rounded-full  text-[#df9b25] flex items-center justify-center  hover:shadow-lg transition-all duration-300"
      >
        <ShoppingCart size={19} />
      </motion.button>

    </div>

  </div>
</motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative bg-card rounded-xl overflow-hidden border border-primary/10 hover:border-primary/30 transition-all shadow-md hover:shadow-lg hover:shadow-primary/15"
    >
      {/* Image Container */}
      <Link href={`/product/${product.id}`}>
        <div className="relative h-40 sm:h-48 overflow-hidden bg-muted cursor-pointer">
          <Image
            src={product.image || '/images/placeholder.jpg'}
            alt={product.nameAr}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-3 sm:p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-base text-white mb-1 line-clamp-2 group-hover:text-primary transition-colors cursor-pointer">
            {product.nameAr}
          </h3>
        </Link>
        <p className="text-white/60 text-xs mb-2 line-clamp-1">{product.descriptionAr}</p>

        {/* Price and Button */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-primary">{product.price} ر.س</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="p-2 bg-primary/80 hover:bg-primary text-secondary rounded-lg transition-all"
          >
            <ShoppingCart size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
