'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const galleryImages = [
  { src: '/images/gallery-1.jpg' },
  { src: '/images/gallery-2.jpg' },
  { src: '/images/gallery-3.jpg' },
  { src: '/images/gallery-4.jpg' },
  { src: '/images/gallery-5.jpg' },
];

export function GallerySection() {
  return (
    <section className="py-9 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-primary/5">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
         
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
            حلويات خلابة
          </h2>

          <p className="text-lg text-foreground/60">
            استمتع بأجمل لحظات الحلويات
          </p>
        </motion.div>

        {/* GRID FIXED */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          {/* 1 */}
          <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden">
            <Image src={galleryImages[0].src} fill className="object-cover" alt="1" />
          </div>

          {/* 2 */}
          <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden">
            <Image src={galleryImages[1].src} fill className="object-cover" alt="2" />
          </div>

          {/* 3 - CENTER BOTTOM */}
          <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden col-span-2 md:col-span-3 flex justify-center">
            <div className="relative w-full md:w-1/2 h-full rounded-2xl overflow-hidden">
              <Image src={galleryImages[2].src} fill className="object-cover" alt="3" />
            </div>
          </div>

          {/* 4 */}
          <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden">
            <Image src={galleryImages[3].src} fill className="object-cover" alt="4" />
          </div>

          {/* 5 */}
          <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden">
            <Image src={galleryImages[4].src} fill className="object-cover" alt="5" />
          </div>

        </div>

      </div>

    </section>
  );
}