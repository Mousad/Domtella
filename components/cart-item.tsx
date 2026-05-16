'use client';

import React from 'react';
import Image from 'next/image';
import { CartItem } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { Trash2, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface CartItemComponentProps {
  item: CartItem;
}

export function CartItemComponent({ item }: CartItemComponentProps) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex gap-4 md:gap-6 p-4 md:p-6 bg-card rounded-xl border border-primary/10 hover:border-primary/30 transition-all"
    >
      {/* Product Image */}
      <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <Image
          src={item.product.image || '/images/placeholder.jpg'}
          alt={item.product.nameAr}
          fill
          className="object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-lg md:text-xl text-[#522a03] mb-1">{item.product.nameAr}</h3>
        <p className="text-[#522a03]/60 text-sm mb-3 line-clamp-2">{item.product.descriptionAr}</p>
        
        <div className="flex items-center justify-between">
          <div className="text-lg md:text-xl font-bold text-primary">
            {item.product.price * item.quantity} ر.س
          </div>

          <div className="flex items-center gap-3">
            {/* Quantity Controls */}
            <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Minus size={18} />
              </button>
              <span className="text-white w-6 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>

            {/* Remove Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => removeFromCart(item.product.id)}
              className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
            >
              <Trash2 size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
