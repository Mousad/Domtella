'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useCart } from '@/context/cart-context';
import { CheckCircle, ArrowRight } from 'lucide-react';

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

export default function CheckoutPage() {
  const { cart, getTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
    paymentMethod: 'cod',
  });

  const total = getTotal();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate order processing
    setTimeout(() => {
      setOrderPlaced(true);
      setIsProcessing(false);
      setTimeout(() => {
        clearCart();
      }, 2000);
    }, 1500);
  };

  if (orderPlaced) {
    return (
      <div className="bg-background text-white min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md space-y-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="w-24 h-24 bg-green-400/20 rounded-full flex items-center justify-center mx-auto"
          >
            <CheckCircle size={56} className="text-green-400" />
          </motion.div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold">تم استلام طلبك!</h1>
            <p className="text-lg text-[#522a03]/80">
              شكراً لك على طلبك. سنبدأ في تحضيره الآن وسيصل إليك قريباً.
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 border border-primary/20 space-y-3 text-sm">
            <div className="text-left">
              <div className="text-[#522a03]/60">رقم الطلب</div>
              <div className="font-bold text-primary">DOM-{Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
            </div>
            <div className="text-left">
              <div className="text-[#522a03]/60">إجمالي</div>
              <div className="font-bold text-xl text-[#522a03]">{total.toFixed(2)} ج . م</div>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/"
              className="inline-block w-full py-4 bg-[#522a03] text-[#f9f9f9] font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              العودة للرئيسية
            </Link>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-background text-white min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">عربة التسوق فارغة</h1>
          <Link
            href="/menu"
            className="inline-block px-6 py-3 bg-primary text-secondary font-bold rounded-lg"
          >
            تابع التسوق
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9] text-white min-h-screen py-22 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-4 mb-12"
        >
          <div
            className={`p-4 rounded-lg border-2 transition-all ${
              step === 1 ? 'border-[#522a03] bg-primary/10' : 'border-primary/20 bg-muted/30'
            }`}
          >
            <div className="text-sm font-semibold text-[#522a03]">الخطوة 1</div>
            <div className='text-[#522a03]'>تفاصيل التسليم</div>
          </div>
          <div
            className={`p-4 rounded-lg border-2 transition-all ${
              step === 2 ? 'border-primary bg-primary/10' : 'border-primary/20 bg-muted/30'
            }`}
          >
            <div className="text-sm font-semibold text-[#522a03]">الخطوة 2</div>
            <div className='text-[#522a03]'>دفع</div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <motion.form
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              onSubmit={handlePlaceOrder}
              className="space-y-6"
            >
              {/* Delivery Details */}
              {step === 1 && (
                <motion.div variants={containerVariants} className="space-y-4">
                  <h2 className="text-2xl font-bold text-[#522a03]">تفاصيل التسليم</h2>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="block text-sm font-semibold text-[#522a03]">الاسم الكامل</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="أحمد محمد"
                      className="w-full px-4 py-3 bg-muted border border-primary/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="block text-sm font-semibold text-[#522a03]" >رقم الهاتف</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="01000000000"
                      className="w-full px-4 py-3 bg-muted border border-primary/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="block text-sm font-semibold text-[#522a03]">العنوان</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="شارع النيل، الدقي"
                      className="w-full px-4 py-3 bg-muted border border-primary/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="block text-sm font-semibold text-[#522a03]">المدينة</label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-muted border border-primary/20 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                      required
                    >
                      <option value="">اختر المدينة</option>
                      <option value="cairo">القاهرة</option>
                      <option value="giza">الجيزة</option>
                      <option value="alexandria">الإسكندرية</option>
                    </select>
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-2">
                    <label className="block text-sm font-semibold text-[#522a03]">ملاحظات الطلب (اختياري)</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="أي ملاحظات خاصة على الطلب..."
                      rows={4}
                      className="w-full px-4 py-3 bg-muted border border-primary/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </motion.div>

                  <motion.button
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep(2)}
                    type="button"
                    className="w-full py-4 bg-gradient-to-r from-primary to-primary/80 text-secondary font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all"
                  >
                    متابعة للدفع
                  </motion.button>
                </motion.div>
              )}

              {/* Payment */}
              {step === 2 && (
                <motion.div variants={containerVariants} className="space-y-4">
                  <h2 className="text-2xl font-bold text-[#522a03]">طريقة الدفع</h2>

                  <motion.div variants={itemVariants} className="space-y-3">
                    {[
                      { id: 'cod', label: 'الدفع عند الاستلام', description: 'ادفع عند استلام طلبك' },
                      { id: 'vodafone', label: 'فودافون كاش', description: 'ادفع عبر فودافون كاش' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.paymentMethod === method.id
                            ? 'border-primary bg-primary/10'
                            : 'border-primary/20 bg-muted/30 hover:border-primary/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={formData.paymentMethod === method.id}
                          onChange={handleInputChange}
                          className="w-5 h-5 accent-primary"
                        />
                        <div>
                          <div className="font-semibold text-[#522a03]" >{method.label}</div>
                          <div className="text-sm text-[#522a03]">{method.description}</div>
                        </div>
                      </label>
                    ))}
                  </motion.div>

                  <div className="flex gap-4 pt-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setStep(1)}
                      type="button"
                      className="flex-1 py-3 bg-muted/50 text-white font-bold rounded-lg border border-primary/20 hover:border-primary/40 transition-all"
                    >
                      السابق
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isProcessing}
                      type="submit"
                      className="flex-1 py-3 bg-gradient-to-r from-primary to-primary/80 text-secondary font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? 'جاري المعالجة...' : 'تأكيد الطلب'}
                      {!isProcessing && <ArrowRight size={18} />}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </motion.form>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="h-fit sticky top-24"
          >
            <div className="bg-[#c4b5a0] rounded-2xl border border-primary/20 p-6 space-y-6">
              <h3 className="text-xl font-bold text-primary">ملخص الطلب</h3>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3 pb-4 border-b border-primary/10">
                    <div className="relative w-18 h-18 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={item.product.image || '/images/placeholder.jpg'}
                        alt={item.product.nameAr}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm line-clamp-1">{item.product.nameAr}</h4>
                      <p className="text-xs text-white/60">الكمية: {item.quantity}</p>
                      <p className="text-primary font-semibold text-sm">
                        {(item.product.price * item.quantity).toFixed(2)} ج . م
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-primary/20 pt-4">
                <div className="flex justify-between text-sm text-white/80">
                  <span>الإجمالي الفرعي</span>
                  <span>{total.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between text-sm text-white/80">
                  <span>التوصيل</span>
                  <span className="text-green-400">مجاني</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-primary/20 pt-3">
                  <span>الإجمالي</span>
                  <span className="text-primary">{total.toFixed(2)} ج . م</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
