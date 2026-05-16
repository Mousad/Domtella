'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"
        >
          {/* About */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className ="text-ms font-bold text-[#df9b25]">Dom <span className="text-[#f9f9f9]">Tella</span></h3>
            <p className="text-white/80 text-sm leading-relaxed">
              أحلى الحلويات تبدأ من هنا - نحن نصنع لحظات سعيدة من خلال الحلويات الفاخرة.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-bold text-primary">روابط سريعة</h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">الرئيسية</Link></li>
              <li><Link href="/menu" className="hover:text-primary transition-colors">المنيو</Link></li>
              <li><Link href="/offers" className="hover:text-primary transition-colors">العروض</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">عن الموقع</Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
        

          {/* Social */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-bold text-primary">تابعنا</h4>
            <div className="flex gap-3">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center text-primary hover:text-secondary transition-all"
              >
                <Instagram size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center text-primary hover:text-secondary transition-all"
              >
                <MessageCircle size={18} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-primary/20 pt-2 flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm"
        >
          <p>&copy; 2024 DomTella. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">شروط الخدمة</Link>
            <Link href="#" className="hover:text-primary transition-colors">سياسة الخصوصية</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
