'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gift, Clock, TrendingUp, Zap } from 'lucide-react';

const offers = [
  {
    id: 1,
    title: 'العرض الذهبي',
    titleAr: 'خصم 30% على جميع الوافل',
    description: 'استمتع بخصم 30% على كل منتجات الوافل',
    discount: '30%',
    icon: Gift,
    color: 'from-primary to-primary/70',
    countdown: '3 أيام',
  },
  {
    id: 2,
    title: 'عرض الكريب الخاص',
    titleAr: 'اشتري 2 كريب واحصل على الثالث مجاناً',
    description: 'عرض محدود الوقت على كل أنواع الكريب',
    discount: 'شراء 2 + 1',
    icon: TrendingUp,
    color: 'from-primary/80 to-primary/50',
    countdown: 'ينتهي الليلة',
  },
  {
    id: 3,
    title: 'سعر العائلة',
    titleAr: '50% خصم على طلبات العائلة الكبيرة',
    description: 'اطلب لعائلتك واحصل على خصم يصل إلى 50%',
    discount: 'حتى 50%',
    icon: Zap,
    color: 'from-primary/70 to-primary/40',
    countdown: 'هذا الأسبوع',
  },
  {
    id: 4,
    title: 'عرض المشروبات',
    titleAr: 'كل مشروب + حلوى بـ 25% خصم',
    description: 'اشتري مشروب وأي حلوى واحصل على 25% خصم',
    discount: '25%',
    icon: Clock,
    color: 'from-primary/60 to-primary/30',
    countdown: '5 أيام',
  },
];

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

export default function OffersPage() {
  const [selectedOffer, setSelectedOffer] = useState<number | null>(null);

  return (
    <div className="bg-background text-white min-h-screen">
      {/* Page Header */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/50 to-background border-b border-primary/10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/30 rounded-full">
            <Gift size={18} className="text-primary" />
            <span className="text-primary font-semibold">عروض حصرية</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              العروض الخاصة
            </span>
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            استمتع بأفضل العروض والخصومات على منتجاتنا الفاخرة
          </p>
        </motion.div>
      </section>

      {/* Offers Grid */}
      <section className="py-12 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {offers.map((offer) => {
              const Icon = offer.icon;
              return (
                <motion.div
                  key={offer.id}
                  variants={itemVariants}
                  onHoverStart={() => setSelectedOffer(offer.id)}
                  onHoverEnd={() => setSelectedOffer(null)}
                  className="group cursor-pointer"
                >
                  <div className={`relative h-64 bg-gradient-to-r ${offer.color} rounded-2xl overflow-hidden border border-primary/20 hover:border-primary/40 transition-all`}>
                    {/* Background Elements */}
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl" />
                      <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary rounded-full blur-3xl" />
                    </div>

                    {/* Content */}
                    <div className="relative h-full flex flex-col justify-between p-6 md:p-8">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <h3 className="text-2xl md:text-3xl font-bold text-white">
                              {offer.titleAr}
                            </h3>
                            <p className="text-white/90 text-sm md:text-base">
                              {offer.description}
                            </p>
                          </div>
                          <Icon className="w-8 h-8 md:w-10 md:h-10 text-white/80 flex-shrink-0" />
                        </div>
                      </div>

                      <div className="flex items-end justify-between">
                        <div>
                          <div className="text-4xl md:text-5xl font-bold text-white mb-1">
                            {offer.discount}
                          </div>
                          <div className="flex items-center gap-2 text-white/80 text-sm">
                            <Clock size={14} />
                            <span>{offer.countdown}</span>
                          </div>
                        </div>

                        <motion.div
                          animate={{
                            opacity: selectedOffer === offer.id ? 1 : 0,
                            x: selectedOffer === offer.id ? 0 : 10,
                          }}
                          className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 text-white font-semibold text-sm"
                        >
                          اطلب الآن
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 md:mt-24 text-center space-y-6 p-8 md:p-12 bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-3xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              لا تفوت أي عرض
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              اشترك في قائمتنا البريدية واحصل على تنبيهات فورية عن العروض الجديدة والخصومات الحصرية
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/menu"
                className="inline-block px-8 py-4 bg-primary text-secondary font-bold rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                ابدأ التسوق الآن
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
