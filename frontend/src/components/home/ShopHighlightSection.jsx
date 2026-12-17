import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShoppingBag,
  Check,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { studioStore } from '../../data/store';
import Reveal from '../common/Reveal';
import ProductQuickViewModal from '../common/ProductQuickViewModal';

const getSortedProducts = (category) => {
  const list = studioStore.getShopProducts(category);
  return [...list].sort(
    (a, b) => Number(Boolean(b.featuredOnHome)) - Number(Boolean(a.featuredOnHome))
  );
};

export default function ShopHighlightSection({ onOpenCart, onAddedToBag }) {
  const [tab, setTab] = useState('all');
  const [categories, setCategories] = useState(() => studioStore.getShopCategories());
  const [products, setProducts] = useState(() => getSortedProducts('all'));
  const [addedId, setAddedId] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const railRef = useRef(null);

  useEffect(() => {
    const sync = () => {
      setCategories(studioStore.getShopCategories());
      setProducts(getSortedProducts(tab));
    };
    sync();
    requestAnimationFrame(() => {
      if (railRef.current) {
        railRef.current.scrollTo({ left: 0, behavior: 'auto' });
      }
      setScrollRatio(0);
      setActiveIndex(0);
    });
    return studioStore.subscribe(sync);
  }, [tab]);

  const updateScrollState = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    setScrollRatio(ratio);
    setCanPrev(el.scrollLeft > 12);
    setCanNext(el.scrollLeft < maxScroll - 12);

    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 420;
    const approxIdx = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(approxIdx);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [products, updateScrollState]);

  useEffect(() => {
    if (!activeProduct) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProduct]);

  const scrollByCards = (dir) => {
    const el = railRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : 500;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleAdd = (product) => {
    studioStore.addToCart(product);
    setAddedId(product.id);
    if (onAddedToBag) onAddedToBag(product.name);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <section className="bg-white text-[#111111] py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Clean Unified Shop Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-7">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D8A44]">
                Studio Shop
              </div>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-[#111111]">
                Homes &amp; products, made simple.
              </h2>
              <p className="text-sm sm:text-base text-[#666666]">
                Custom designer wardrobes and quiet home appliances crafted for everyday living.
              </p>
            </div>

            <Link
              to="/shop"
              className="hidden lg:inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:text-[#0D8A44] shrink-0"
            >
              <span>Explore Full Shop ({products.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        {/* Clean Single-Row Filter Pills + Right Arrow Controls */}
        <div className="flex items-center justify-between gap-3 mb-6 sm:mb-7">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 min-w-0 flex-1">
            {categories.map((t) => {
              const label =
                t.id === 'all'
                  ? 'All'
                  : t.id === 'wardrobes'
                  ? 'Wardrobes'
                  : t.id === 'appliances'
                  ? 'Appliances'
                  : t.id === 'furniture'
                  ? 'Furniture'
                  : t.label.replace(/^Designer\s+/i, '');
              const isSelected = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                    isSelected
                      ? 'btn-glossy-dark'
                      : 'bg-[#F4F4F4] border border-[#E6E6E6] text-[#555555] hover:border-[#111111]/40 hover:text-[#111111]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canPrev}
              aria-label="Scroll shop items left"
              className="glass-pill w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#111111] disabled:opacity-35 hover:border-[#111111] transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canNext}
              aria-label="Scroll shop items right"
              className="glass-pill w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#111111] disabled:opacity-35 hover:border-[#111111] transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Single Horizontal Scroll Showcase: 2 Items in View + Animated Rest on Side Scroll */}
        <div className="relative">
          <div
            ref={railRef}
            onScroll={updateScrollState}
            className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 scrollbar-none"
          >
            {products.map((product, idx) => {
              const isAdded = addedId === product.id;
              const quickSpecs = product.specs ? product.specs.slice(0, 3) : [];
              const distanceFromActive = Math.abs(idx - activeIndex);
              const isFocusedPair = distanceFromActive <= 1;

              return (
                <article
                  key={product.id}
                  style={{
                    transform: isFocusedPair
                      ? 'scale(1) translateY(0px)'
                      : 'scale(0.955) translateY(8px)',
                    opacity: isFocusedPair ? 1 : 0.72,
                    transition:
                      'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease, box-shadow 0.45s ease'
                  }}
                  className="group w-[86%] sm:w-[74%] md:w-[calc(50%-12px)] shrink-0 snap-start rounded-3xl bg-[#F4F4F4] border border-[#E6E6E6] hover:border-[#111111]/30 hover:shadow-[0_18px_42px_rgba(15,23,43,0.08)] overflow-hidden flex flex-col justify-between p-4 sm:p-6"
                >
                  <div className="space-y-3.5 sm:space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#666666] truncate">
                        {product.categoryLabel}
                      </span>
                      {product.tag && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#13B75E]/15 text-[#0D8A44] text-[11px] font-semibold shrink-0">
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-white block text-left"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="media-zoom w-full h-full object-cover"
                      />
                      <span className="glass-pill absolute bottom-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold text-[#111111] opacity-0 group-hover:opacity-100 transition-opacity">
                        Quick View
                      </span>
                    </button>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="font-display text-lg sm:text-2xl font-semibold text-[#111111] text-left hover:text-[#0F172B]"
                      >
                        {product.name}
                      </button>
                      <div className="font-display text-lg sm:text-xl font-semibold text-[#111111] tabular-nums shrink-0">
                        {product.priceText}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#666666] leading-relaxed line-clamp-2">
                      {product.shortDesc}
                    </p>

                    {quickSpecs.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 border-t border-black/10">
                        {quickSpecs.map((spec) => (
                          <div key={spec.label}>
                            <div className="text-[10px] sm:text-[11px] text-[#666666]">
                              {spec.label}
                            </div>
                            <div className="text-[11px] sm:text-xs font-semibold text-[#111111] truncate mt-0.5">
                              {spec.value.split('(')[0].trim()}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 sm:pt-5 mt-4 sm:mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`btn-kinetic flex-1 py-3 px-4 sm:px-5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 ${isAdded
                        ? 'bg-[#0D8A44] text-white shadow-md'
                        : 'btn-glossy-dark'
                        }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="btn-kinetic glass-pill py-3 px-4 sm:px-5 rounded-full text-[#111111] text-xs font-semibold hover:border-[#111111]"
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Final Signature Midnight Card to Open Full Catalog */}
            <div className="w-[86%] sm:w-[74%] md:w-[calc(50%-12px)] shrink-0 snap-start rounded-3xl bg-[#0F172B] text-white p-6 sm:p-8 flex flex-col justify-between min-h-[340px] sm:min-h-[420px]">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white/85">
                  Full Catalog
                </span>
                <h4 className="font-display text-2xl sm:text-4xl font-semibold leading-tight">
                  See all wardrobes &amp; home appliances
                </h4>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-md">
                  Browse every finish, pick custom sizes, and get doorstep delivery with installation across Bengaluru, Hyderabad, and Tirupati.
                </p>
              </div>

              <div className="pt-6 sm:pt-8 space-y-4">
                <div className="text-xs text-white/70 border-t border-white/15 pt-4">
                  Free home measurement included before fitting.
                </div>
                <Link
                  to="/shop"
                  className="btn-kinetic btn-glossy-light w-full py-3.5 px-6 rounded-full text-xs font-semibold inline-flex items-center justify-between"
                >
                  <span>Visit Full Shop</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive Scroll Progress Bar + Quick View All */}
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:max-w-sm">
              <div className="flex-1 h-1.5 rounded-full bg-[#E6E6E6] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#111111] transition-all duration-150"
                  style={{ width: `${Math.max(22, Math.round(scrollRatio * 100))}%` }}
                />
              </div>
              <span className="text-xs font-medium text-[#666666] whitespace-nowrap tabular-nums">
                {Math.min(products.length, activeIndex + 2)} / {products.length} items
              </span>
              <div className="flex sm:hidden items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollByCards(-1)}
                  disabled={!canPrev}
                  aria-label="Previous shop item"
                  className="glass-pill w-8 h-8 rounded-full flex items-center justify-center text-[#111111] disabled:opacity-35"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCards(1)}
                  disabled={!canNext}
                  aria-label="Next shop item"
                  className="glass-pill w-8 h-8 rounded-full flex items-center justify-center text-[#111111] disabled:opacity-35"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <Link
              to="/shop"
              className="btn-kinetic inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:text-[#0D8A44]"
            >
              <span>Browse All {products.length} Products in Shop</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Shared Blurry Glossy Quick-View Modal */}
      <ProductQuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddedToBag={onAddedToBag}
        onOpenCart={onOpenCart}
      />
    </section>
  );
}
