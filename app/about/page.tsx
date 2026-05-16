'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Zap, Star } from 'lucide-react';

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
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'الشغف',
      description: 'نحن نضع الحب والشغف في كل منتج',
    },
    {
      icon: Star,
      title: 'الجودة',
      description: 'أفضل المكونات والتجهيزات',
    },
    {
      icon: Users,
      title: 'العائلة',
      description: 'نخدم عملائنا كأفراد عائلتنا',
    },
    {
      icon: Zap,
      title: 'الابتكار',
      description: 'دائماً نبتكر نكهات جديدة',
    },
  ];

  const stats = [
    { label: 'سنة', value: '5+', description: 'سنوات من النجاح' },
    { label: 'عميل', value: '10K+', description: 'عملاء سعداء' },
    { label: 'منتج', value: '50+', description: 'منتج فاخر' },
    { label: 'فرع', value: '3', description: 'فروع في المدينة' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
  {/* Hero Section */}
<section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

    {/* Text */}
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 text-center md:text-right"
    >
      <h1 className="text-5xl md:text-6xl font-bold">
        <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          عن DomTella
        </span>
      </h1>

      <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
        نحن لا نصنع الحلويات فقط... نحن نصنع لحظات سعيدة
      </p>
    </motion.div>

    {/* Image */}
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative"
    >
      <div className="rounded-2xl overflow-hidden shadow-xl border border-border">
        <img
          src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGA8XSGEaNbSNDry9Yf_nEh4AiOeFp6HxwsJzRNVY3vYFcTVeewNBIimwGI_2YDvdLzlsQnNYt_R6bmI51GxWIiKXYI_Kds9z7tTlJdZ9wvGwSk3mIp1tXbabD1UL2-8Y6y-apx=w426-h240-k-no"
          alt="DomTella desserts"
          className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
    </motion.div>

  </div>
</section>

  {/* Story */}
  <section className="py-20 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto space-y-16">

      <motion.div variants={itemVariants} className="space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">قصتنا</h2>

        <p className="text-muted-foreground leading-relaxed text-lg">
          بدأت رحلة DomTella برؤية بسيطة: تقديم حلويات فاخرة عالية الجودة لكل الأسرة المصرية...
        </p>

        <p className="text-muted-foreground leading-relaxed text-lg">
          كل منتج نقدمه هو ثمرة عمل دؤوب واهتمام بالتفاصيل...
        </p>
      </motion.div>

      {/* Values */}
      <motion.div className="space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">قيمنا</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="flex gap-4 p-6 bg-card border border-border rounded-2xl 
                           hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <Icon className="w-8 h-8 text-primary mt-1" />

                <div>
                  <h3 className="font-semibold text-lg">{value.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div className="space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">إنجازاتنا</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -6 }}
              className="text-center p-6 bg-card border border-border rounded-2xl
                         hover:border-primary/40 transition-all"
            >
              <div className="text-3xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Mission */}
      <motion.div
        className="p-10 rounded-2xl border border-primary/20
                   bg-gradient-to-r from-primary/10 to-transparent"
      >
        <h2 className="text-3xl font-bold mb-4">رسالتنا</h2>
        <p className="text-muted-foreground leading-relaxed text-lg">
          نسعى لأن نكون المكان الأول الذي يفكر فيه الناس عندما يريدون حلويات فاخرة...
        </p>
      </motion.div>

    </div>
  </section>
</div>
  );
}
