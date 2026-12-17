import React, { useEffect } from 'react';
import HeroSection from '../../components/home/HeroSection';
import ShopHighlightSection from '../../components/home/ShopHighlightSection';
import FeaturedWorks from '../../components/home/FeaturedWorks';
import InquiryCTA from '../../components/home/InquiryCTA';
import { usePageMeta } from '../../hooks/usePageMeta';

export default function HomePage({ onOpenCart, onAddedToBag }) {
  usePageMeta(
    'Modern Homes, Designer Wardrobes & Appliances',
    'THE ARTIHC STUDIO designs modern homes and offices across Bengaluru, Hyderabad, and Tirupati, and crafts designer wardrobes and home appliances.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full">
      <HeroSection />
      <ShopHighlightSection onOpenCart={onOpenCart} onAddedToBag={onAddedToBag} />
      <FeaturedWorks />
      <InquiryCTA />
    </main>
  );
}
