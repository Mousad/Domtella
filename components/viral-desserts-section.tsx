'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const viralDesserts = [
  {
    title: 'برج الشوكولاتة الفاخر',
    desc: 'أعظم إبداع شوكولاتي يذوب في الفم',
    image: '/images/viral-1.jpg',
    delay: 0,
  },
  {
    title: 'آيس كريم الجنة',
    desc: 'أحلام حلوة بكل ملعقة',
    image: '/images/viral-2.jpg',
    delay: 0.1,
  },
  {
    title: 'كعكة الحب',
    desc: 'احتفل بكل اللحظات الجميلة',
    image: '/images/viral-3.jpg',
    delay: 0.2,
  },
];

export function ViralDessertsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f9f9f9]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
            حلويات فيروسية
          </h2>
          <p className="text-lg text-foreground/60">
            تجارب لذيذة تشاركها مع أحبائك
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {viralDesserts.map((dessert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: dessert.delay }}
              viewport={{ once: true }}

              className={`
                group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer
                ${idx === 2 ? 'md:col-span-2 lg:col-span-1 md:mx-auto' : ''}
              `}
            >

              <div className="relative h-96 overflow-hidden">

                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  <Image
                    src={dessert.image}
                    alt={dessert.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6 text-white">

                  <h3 className="text-2xl font-bold mb-2">
                    {dessert.title}
                  </h3>

                  <p className="text-sm opacity-90 mb-4">
                    {dessert.desc}
                  </p>

                  <Link href="/menu">

                    <button
                      className="bg-primary text-secondary font-bold px-6 py-3 rounded-lg w-full text-center"
                    >
                      اطلب الآن
                    </button>

                  </Link>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}