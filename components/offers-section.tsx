'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const offers = [
  {
    title: 'خصم 40٪ على الوافل',
    subtitle: 'احصل على أطيب وافل بأفضل سعر',
    discount: '40%',
    image:
      'https://i.pinimg.com/736x/24/6f/cb/246fcbb8391d204b5b3daa232a9083d5.jpg',
  },
  {
    title: '3 وجبات + مشروب مجاني',
    subtitle: 'عرض محدود لوقت قصير جداً',
    discount: 'مجاني',
    image:
      'https://i.pinimg.com/736x/a2/43/51/a24351d202d0399d666b77f8528e4009.jpg',
  },
];

export function OffersSection() {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >

          <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-full border border-primary/20 mb-4">
             عروض محدودة
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-secondary">
            احصل على أفضل الأسعار
          </h2>

        </motion.div>

        {/* Offers Grid */}
        <div className="grid grid-cols-2 gap-4 md:gap-6">

          {offers.map((offer, idx) => (

            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all min-h-[280px] md:min-h-[420px]"
            >

              {/* Background Image */}
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                className="object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/55" />

              {/* Decorative Shapes */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"
              />

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"
              />

              {/* Content */}
              <div className="relative z-10 h-full p-4 md:p-8 flex flex-col justify-between text-white">

                <div>

                  <div className="text-3xl md:text-6xl font-extrabold mb-4 text-white">
                    {offer.discount}
                  </div>

                  <h3 className="text-xl md:text-3xl font-bold mb-3 leading-tight">
                    {offer.title}
                  </h3>

                  <p className="text-sm md:text-lg opacity-90">
                    {offer.subtitle}
                  </p>

                </div>

                {/* Button */}
                <Link href="/menu">

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 md:py-4 bg-white text-secondary font-bold rounded-xl hover:bg-primary hover:text-white transition-all text-sm md:text-base"
                  >
                    اطلب الآن
                  </motion.button>

                </Link>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}