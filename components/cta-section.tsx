'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export function CTASection() {
  return (
    <>
      {/* ================= CTA SECTION ================= */}
      <section className="py-9 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >

            {/* Background Image */}
            <Image
              src="https://i.pinimg.com/736x/55/03/f0/5503f06193bdb86ad818773fa49b0215.jpg"
              alt="cta background"
              fill
              className="object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Content */}
            <div className="relative z-10 px-8 py-16 sm:px-12 sm:py-24 text-center text-white">

              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                جاهز لتجربة الجنة؟
              </h2>

              <p className="text-lg opacity-90 mb-8">
                اطلب الآن واستمتع بتوصيل سريع وآمن لأحلى الحلويات
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">

                <Link href="/menu">
                  <button className="px-10 py-4 bg-white text-secondary font-bold rounded-lg">
                    اطلب الآن
                  </button>
                </Link>

                <Link href="/contact">
                  <button className="px-10 py-4 border-2 border-white text-white font-bold rounded-lg">
                    تواصل معنا
                  </button>
                </Link>

              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* ================= CONTACT CARDS ================= */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-secondary mb-4">
              تواصل معنا
            </h2>
            <p className="text-foreground/60">
              نحن هنا لخدمتك في أي وقت
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Card 1 - Info */}
            <motion.div
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl shadow-lg border bg-white"
            >
              <h3 className="text-xl font-bold text-secondary mb-2">
                 العنوان
              </h3>
              <p className="text-foreground/60">
                القاهرة - مصر
              </p>
            </motion.div>

            {/* Card 2 - Phone */}
            <motion.div
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl shadow-lg border bg-white"
            >
              <h3 className="text-xl font-bold text-secondary mb-2">
                 الهاتف
              </h3>
              <p className="text-foreground/60">
                01558429424
              </p>
            </motion.div>

            {/* Card 3 - Map */}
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

          </div>

        </div>
      </section>
    </>
  );
}