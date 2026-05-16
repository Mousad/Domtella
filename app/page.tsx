'use client';

import { HeroSection } from '@/components/hero-section';
import { BestSellersSection } from '@/components/best-sellers-section';
import { CategoriesSection } from '@/components/categories-section';
import { OffersSection } from '@/components/offers-section';
import { ViralDessertsSection } from '@/components/viral-desserts-section';
import { ReviewsSection } from '@/components/reviews-section';
import { GallerySection } from '@/components/gallery-section';
import { CTASection } from '@/components/cta-section';

export default function Home() {
  return (
    <div className="w-full bg-white">
      <HeroSection />
      <CategoriesSection />
      <BestSellersSection />
     
      <BestSellersSection />

      <OffersSection />
      <ViralDessertsSection />
      <ReviewsSection />
      <GallerySection />
      <CTASection />
    </div>
  );
}
