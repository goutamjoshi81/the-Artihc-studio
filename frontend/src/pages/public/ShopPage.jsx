import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Check,
  ShieldCheck,
  Truck,
  Ruler,
  ArrowUpRight
} from 'lucide-react';
import { studioStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import ProductQuickViewModal from '../../components/common/ProductQuickViewModal';

export default function ShopPage({ onOpenCart, onAddedToBag }) {
  usePageMeta(
    'Shop Designer Wardrobes & Home Appliances',
    'Browse designer wardrobes, built-in quiet kitchen chimneys, ovens, ceiling fans, and custom furniture by THE ARTIHC STUDIO.'
  );

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [addedId, setAddedId] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const syncCatalog = () => {
      setCategories(studioStore.getShopCategories());
      const all = studioStore.getShopProducts(selectedCategory);
      if (!searchQuery.trim()) {
        setProducts(all);
      } else {
        const q = searchQuery.toLowerCase();
        setProducts(
          all.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.shortDesc.toLowerCase().includes(q) ||
              p.categoryLabel.toLowerCase().includes(q)
          )
        );
      }
    };
    syncCatalog();
    return studioStore.subscribe(syncCatalog);
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (!activeProduct) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProduct]);

  const handleAddToCart = (product) => {
    studioStore.addToCart(product);
    setAddedId(product.id);
    if (onAddedToBag) onAddedToBag(product.name);
    setTimeout(() => setAddedId(null), 1300);
  };

  return (
    <main className="w-full pt-[72px] bg-white text-[#111111]">
      {/* Clean Shop Banner */}
      <section className="bg-[#F4F4F4] border-b border-[#E6E6E6] py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#13B75E]/15 text-[#0D8A44] text-xs font-semibold">
              Studio Shop
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#111111]">
              Designer Wardrobes &amp; Home Appliances
            </h1>
            <p className="text-base text-[#666666] leading-relaxed">
              Ready-to-fit designer wardrobes, quiet kitchen chimneys, built-in ovens, ceiling fans, and custom furniture for modern Indian homes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-kinetic btn-glossy-dark inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Cart</span>
            </button>
            <Link
              to="/contact"
              className="btn-kinetic glass-pill inline-flex items-center gap-2 px-5 py-3 rounded-full text-[#111111] text-xs font-semibold hover:border-[#111111]"
            >
              <span>Need Custom Size?</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Frosted Glass Filter & Search Bar */}
      <section className="sticky top-[68px] sm:top-[72px] z-30 glass-nav border-b border-white/70">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${isActive
                    ? 'bg-[#111111] text-white shadow-sm'
                    : 'bg-[#F4F4F4] text-[#555555] hover:text-[#111111] border border-[#E6E6E6]'
                    }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search wardrobes, chimneys, fans..."
              aria-label="Search shop products"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F4F4F4] border border-[#E6E6E6] text-xs text-[#111111] placeholder:text-[#666666] focus:outline-none focus:border-[#111111] focus:bg-white"
            />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {products.length === 0 ? (
            <div className="p-14 text-center rounded-3xl bg-[#F4F4F4] border border-[#E6E6E6] space-y-4">
              <div className="font-display text-2xl font-semibold text-[#111111]">
                No matching products found
              </div>
              <p className="text-sm text-[#666666]">Try clearing your search or viewing all products.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="btn-kinetic px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-[#0F172B]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((product) => {
                const isAdded = addedId === product.id;
                const quickSpecs = product.specs ? product.specs.slice(0, 2) : [];
                return (
                  <article
                    key={product.id}
                    className="group rounded-3xl overflow-hidden bg-[#F4F4F4] border border-[#E6E6E6] hover:border-[#111111]/30 transition-all flex flex-col justify-between p-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#666666]">
                          {product.categoryLabel}
                        </span>
                        {product.tag && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#13B75E]/15 text-[#0D8A44] text-[11px] font-semibold">
                            {product.tag}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white block text-left"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="media-zoom w-full h-full object-cover"
                        />
                      </button>

                      <div className="space-y-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="font-display text-lg font-semibold text-[#111111] text-left hover:text-[#0F172B] block"
                        >
                          {product.name}
                        </button>
                        <p className="text-xs text-[#666666] leading-relaxed line-clamp-2">
                          {product.shortDesc}
                        </p>
                      </div>

                      {quickSpecs.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-black/10">
                          {quickSpecs.map((spec) => (
                            <div key={spec.label}>
                              <div className="text-[10px] text-[#666666]">{spec.label}</div>
                              <div className="text-[11px] font-semibold text-[#111111] truncate mt-0.5">
                                {spec.value.split('(')[0].trim()}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 mt-4 border-t border-black/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-semibold text-[#111111] tabular-nums">
                          {product.priceText}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-xs font-semibold text-[#555555] hover:text-[#111111] underline underline-offset-4"
                        >
                          Details
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className={`btn-kinetic w-full py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 ${isAdded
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
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Simple Trust Strip */}
      <section className="pb-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-3xl bg-[#F4F4F4] border border-[#E6E6E6] flex items-start gap-4">
            <Ruler className="w-5 h-5 text-[#111111] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-semibold text-[#111111]">
                Free Home Measurement
              </h2>
              <p className="text-xs text-[#666666] mt-1">
                Our team visits your home to measure walls and power points before delivery.
              </p>
            </div>
          </div>
          <div className="p-6 rounded-3xl bg-[#F4F4F4] border border-[#E6E6E6] flex items-start gap-4">
            <Truck className="w-5 h-5 text-[#111111] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-semibold text-[#111111]">
                Clean Delivery &amp; Fitting
              </h2>
              <p className="text-xs text-[#666666] mt-1">
                Trained installers fit your wardrobe or appliance cleanly across BLR, HYD &amp; Tirupati.
              </p>
            </div>
          </div>
          <div className="p-6 rounded-3xl bg-[#0F172B] text-white flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-[#13B75E] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-semibold">Warranty &amp; After-Care</h2>
              <p className="text-xs text-white/75 mt-1">
                Direct service support on hardware, motors, and finishes with zero hassle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Glassy High-Contrast Quick-View Popup Modal */}
      <ProductQuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddedToBag={onAddedToBag}
        onOpenCart={onOpenCart}
      />
    </main>
  );
}
