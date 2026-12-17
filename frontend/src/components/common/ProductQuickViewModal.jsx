import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, MessageSquare, Check, Plus, Minus } from 'lucide-react';
import { studioStore } from '../../data/store';

export const FINISH_OPTIONS = ['Natural Oak', 'Dark Teak & Glass', 'Matte Charcoal'];

export default function ProductQuickViewModal({ product, onClose, onAddedToBag, onOpenCart }) {
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[0]);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedFinish(FINISH_OPTIONS[0]);
    setQty(1);
    setJustAdded(false);
  }, [product?.id]);

  if (!product) return null;

  const handleAddToCart = () => {
    const itemToSave = selectedFinish
      ? {
          ...product,
          id: `${product.id}-${selectedFinish}`,
          name: `${product.name} (${selectedFinish})`
        }
      : product;
    for (let i = 0; i < qty; i += 1) {
      studioStore.addToCart(itemToSave);
    }
    setJustAdded(true);
    if (onAddedToBag) onAddedToBag(itemToSave.name);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 glass-menu-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass-glossy text-[#111111] grid grid-cols-1 md:grid-cols-2 animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Crisp Full-Bleed Image with Subtle Glass Tag */}
        <div className="relative aspect-[16/10] sm:aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#F4F4F4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.tag && (
            <span className="glass-pill absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold text-[#0D8A44]">
              {product.tag}
            </span>
          )}
        </div>

        {/* Right: Glossy Translucent Frosted Details Panel */}
        <div className="relative p-5 sm:p-8 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-8 flex flex-col justify-between gap-4 sm:gap-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/45 to-transparent"
          />
          <div className="relative space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#0A6E36]">{product.categoryLabel}</div>
                <h2 className="font-display text-2xl font-semibold text-[#111111] mt-1">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="glass-pill w-9 h-9 rounded-full text-[#111111] flex items-center justify-center hover:border-[#111111] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="font-display text-2xl font-semibold text-[#111111] tabular-nums">
              {product.priceText}
            </div>

            <p className="text-sm text-[#27272A] leading-relaxed">
              {product.fullDesc}
            </p>

            {/* Finish Selector */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#111111]">Pick Finish / Color:</div>
              <div className="flex flex-wrap gap-2">
                {FINISH_OPTIONS.map((fin) => {
                  const active = selectedFinish === fin;
                  return (
                    <button
                      key={fin}
                      type="button"
                      onClick={() => setSelectedFinish(fin)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                        active
                          ? 'bg-[#111111] text-white border-[#111111] shadow-sm'
                          : 'glass-pill text-[#333333] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {fin}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specs List */}
            {product.specs && product.specs.length > 0 && (
              <dl className="divide-y divide-black/10 text-xs pt-1 glass-subcard rounded-2xl px-4">
                {product.specs.map((s) => (
                  <div key={s.label} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#666666]">{s.label}</dt>
                    <dd className="font-semibold text-[#111111] text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Quantity + Add to Cart + WhatsApp */}
          <div className="space-y-2.5 pt-2">
            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center rounded-full glass-pill px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#111111] hover:bg-white transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#111111]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#111111] hover:bg-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (justAdded && onOpenCart) {
                    onClose();
                    onOpenCart();
                  } else {
                    handleAddToCart();
                  }
                }}
                className={`btn-kinetic flex-1 py-3 px-5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 ${
                  justAdded
                    ? 'bg-[#0D8A44] text-white hover:bg-[#0A7037] shadow-md'
                    : 'btn-glossy-dark'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added! View Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`https://wa.me/917799392012?text=${encodeURIComponent(
                `Hello THE ARTIHC STUDIO, I am interested in "${product.name}" in ${selectedFinish} (${product.priceText}). Can you share more details?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic w-full py-2.5 rounded-full glass-pill text-[#111111] text-xs font-semibold flex items-center justify-center gap-2 hover:border-[#111111]"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
