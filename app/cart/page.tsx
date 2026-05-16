'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/cart-context';
import { CartItemComponent } from '@/components/cart-item';
import { ShoppingCart, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { cart, getTotal, clearCart } = useCart();
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);

  const subtotal = getTotal();
  const discountAmount = (subtotal * couponDiscount) / 100;
  const total = subtotal - discountAmount;

  const applyCoupon = () => {
    if (appliedCoupon === 'WELCOME10') setCouponDiscount(10);
    else if (appliedCoupon === 'SAVE20') setCouponDiscount(20);
    else setCouponDiscount(0);
  };

  /* ================= EMPTY CART ================= */
  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background text-[#522a03]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 max-w-sm"
        >
          <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
            <ShoppingCart size={40} className="text-primary" />
          </div>

          <h1 className="text-2xl md:text-4xl font-bold">
            عربة التسوق فارغة
          </h1>

          <p className="text-sm md:text-base text-[#522a03]/70">
            لم تختر أي منتجات بعد. ابدأ التسوق الآن.
          </p>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-secondary font-bold rounded-xl shadow-md"
          >
            تابع التسوق
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    );
  }

  /* ================= CART PAGE ================= */
  return (
    <div className="min-h-screen bg-background text-[#522a03] py-20 md:py-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-12 text-center md:text-left"
        >
          <h1 className="text-2xl md:text-5xl font-bold">
            عربة التسوق
            <span className="text-primary"> ({cart.length})</span>
          </h1>

          <p className="text-sm md:text-base text-[#522a03]/70 mt-2">
            راجع طلبك قبل الدفع
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">

          {/* ITEMS */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <CartItemComponent key={item.product.id} item={item} />
              ))}
            </AnimatePresence>
          </div>

          {/* SUMMARY */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:sticky lg:top-24"
          >
            <div className="bg-white border border-primary/20 rounded-2xl shadow-lg p-5 md:p-6 space-y-5">

              <h3 className="text-lg md:text-xl font-bold text-primary">
                ملخص الطلب
              </h3>

              {/* PRICES */}
              <div className="space-y-2 text-sm">

                <div className="flex justify-between">
                  <span>الإجمالي الفرعي</span>
                  <span>{subtotal.toFixed(2)} ج . م</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>الخصم</span>
                    <span>-{discountAmount.toFixed(2)} ج . م</span>
                  </div>
                )}

                <div className="border-t pt-3 flex justify-between font-bold text-base">
                  <span>الإجمالي</span>
                  <span className="text-primary">{total.toFixed(2)} ج . م</span>
                </div>

              </div>

              {/* COUPON */}
              <div className="space-y-2">
                <input
                  value={appliedCoupon}
                  onChange={(e) => setAppliedCoupon(e.target.value)}
                  placeholder="كود الخصم"
                  className="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:border-primary"
                />

                <button
                  onClick={applyCoupon}
                  className="w-full py-3 bg-primary text-secondary font-bold rounded-xl"
                >
                  تطبيق الكود
                </button>
              </div>

              {/* BUTTONS */}
              <Link
                href="/checkout"
                className="block w-full py-3 bg-primary text-secondary font-bold rounded-xl text-center"
              >
                الدفع الآن
              </Link>

              <Link
                href="/menu"
                className="block w-full py-3 bg-gray-100 text-center rounded-xl font-semibold"
              >
                متابعة التسوق
              </Link>

              <button
                onClick={clearCart}
                className="w-full text-sm text-red-500 hover:bg-red-50 py-2 rounded-lg"
              >
                حذف كل العناصر
              </button>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}