'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'فاطمة محمد',
    text: 'أفضل حلويات في المدينة! الجودة عالية جداً والتوصيل سريع وموثوق',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/98/3c/13/983c13801524c656e980176938943210.jpg',
  },
  {
    name: 'علي أحمد',
    text: 'تجربة رائعة من البداية للنهاية. الطعم لذيذ والخدمة ممتازة',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/fd/a5/3d/fda53d3a740a97f5f7dedd2e2561dd07.jpg',
  },
  {
    name: 'نور خالد',
    text: 'الحلويات طازة وشهية جداً، أوصي بها بقوة لجميع أصدقائي',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/e7/92/01/e79201971c806fddccfcfa1f10e131bc.jpg',
  },
  {
    name: 'آية فاروق',
    text: 'يستحق كل ريال. جودة فاخرة بأسعار معقولة',
    rating: 5,
    avatar: 'https://i.pinimg.com/736x/1a/03/90/1a0390308363b17142ec6c2ce4fbfbd1.jpg',
  },
];

export function ReviewsSection() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          

          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
 آراء عملائنا          </h2>

          <p className="text-lg text-foreground/60">
            اسحب لعرض التقييمات
          </p>
        </motion.div>

        {/* Swipe Card */}
        <div className="relative h-[170px] flex items-center justify-center">

          <AnimatePresence mode="wait">

            <motion.div
              key={index}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.x < -100) next();
                if (info.offset.x > 100) prev();
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute w-full bg-gradient-to-br from-white to-primary/5 p-8 rounded-xl shadow-lg border border-border cursor-grab active:cursor-grabbing"
            >

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: reviews[index].rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/70 mb-6 leading-relaxed text-lg">
                "{reviews[index].text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={reviews[index].avatar}
                  alt={reviews[index].name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-secondary">
                    {reviews[index].name}
                  </h4>
                  <p className="text-sm text-foreground/50">
                    عميل موثوق
                  </p>
                </div>
              </div>

            </motion.div>

          </AnimatePresence>

        </div>

        {/* Dots */}
       
       

      </div>
    </section>
  );
}