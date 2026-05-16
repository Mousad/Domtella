'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from 'lucide-react';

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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'الهاتف',
      value: '+201000000000',
      description: 'اتصل بنا في أي وقت',
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      value: 'info@domtella.com',
      description: 'سنرد عليك خلال 24 ساعة',
    },
    {
      icon: MapPin,
      title: 'العنوان',
      value: 'القاهرة، مصر',
      description: 'شارع النيل، الدقي',
    },
    {
      icon: Clock,
      title: 'ساعات العمل',
      value: '10 ص - 11 م',
      description: 'كل أيام الأسبوع',
    },
  ];

  return (
  <div className="bg-background text-foreground min-h-screen">
    
    {/* Page Header */}
   <section className="relative py-22 md:py-32 px-4 sm:px-6 lg:px-8 border-b border-border overflow-hidden">

  {/* Background Image */}
  <div className="absolute inset-0">
    <img
      src="https://i.pinimg.com/736x/63/06/37/630637f3cb43ec52e8c2365dbdc439aa.jpg"
      alt="Contact Us"
      className="w-full h-full object-cover"
    />

    {/* Dark Overlay for readability */}
    <div className="absolute inset-0 bg-black/60" />
  </div>

  {/* Content */}
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="relative z-10 max-w-3xl mx-auto text-center space-y-3"
  >
    <h1 className="text-4xl md:text-6xl font-bold text-white">
      اتصل بنا
    </h1>

    <p className="text-lg md:text-xl text-white/80 leading-relaxed">
      نحن هنا لسماع منك. لا تتردد في التواصل معنا
    </p>
  </motion.div>

</section>

    {/* Contact Methods */}
    <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="p-6 bg-card rounded-xl border border-border 
                           hover:border-primary/40 transition-all"
              >
                <Icon className="w-10 h-10 text-primary mb-4" />

                <h3 className="font-bold text-lg text-foreground mb-2">
                  {method.title}
                </h3>

                <p className="font-semibold text-primary mb-2">
                  {method.value}
                </p>

                <p className="text-sm text-muted-foreground">
                  {method.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Contact Form and Social */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* FORM */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-6"
          >
            
            <div className="grid md:grid-cols-2 gap-4">

              <motion.div variants={itemVariants} className="space-y-2">
                <label className="text-sm font-semibold">الاسم</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="أدخل اسمك"
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg 
                             text-foreground placeholder:text-muted-foreground 
                             focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-2">
                <label className="text-sm font-semibold">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="بريدك الإلكتروني"
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg 
                             text-foreground placeholder:text-muted-foreground 
                             focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </motion.div>

            </div>

            <motion.div variants={itemVariants} className="space-y-2">
              <label className="text-sm font-semibold">الموضوع</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="موضوع الرسالة"
                className="w-full px-4 py-3 bg-card border border-border rounded-lg 
                           text-foreground placeholder:text-muted-foreground 
                           focus:outline-none focus:border-primary transition-colors"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <label className="text-sm font-semibold">الرسالة</label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="اكتب رسالتك..."
                rows={6}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg 
                           text-foreground placeholder:text-muted-foreground 
                           focus:outline-none focus:border-primary transition-colors resize-none"
                required
              />
            </motion.div>

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className="w-full py-4 bg-primary text-primary-foreground 
                         font-bold rounded-lg hover:shadow-lg hover:shadow-primary/30 
                         transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Send size={20} />
              {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
            </motion.button>

          </motion.form>

          {/* SOCIAL */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6"
          >

            {/* Social */}
            <motion.div
              variants={itemVariants}
              className="p-6 bg-card rounded-xl border border-border space-y-4"
            >
              <h3 className="font-bold text-lg">تابعنا</h3>

              <div className="space-y-3">

                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <MessageCircle size={20} />
                  <span>WhatsApp</span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <span>Instagram</span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <span>Facebook</span>
                </motion.a>

              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              whileHover={{ y: -8 }}
              className="p-0 rounded-2xl shadow-lg overflow-hidden border bg-white"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2691.3179572602357!2d30.946264099999997!3d29.9676925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145856f43143de9f%3A0x99f3918befe47148!2z2K_ZiNmFINiq2YrZhNin!5e1!3m2!1sar!2seg!4v1778949050982!5m2!1sar!2seg"
                width="100%"
                height="220"
                loading="lazy"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  </div>
);
}
