import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageSquare, CheckCircle2 } from 'lucide-react';
import { studioStore } from '../../data/store';

export default function CartDrawer({ isOpen, onClose }) {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('Bengaluru');
  const [orderSent, setOrderSent] = useState(false);

  useEffect(() => {
    const update = () => setCart(studioStore.getCart());
    update();
    return studioStore.subscribe(update);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const total = studioStore.getCartTotal();

  const generateWhatsAppOrder = () => {
    const itemsList = cart
      .map((item) => `• ${item.name} × ${item.qty} (${item.priceText})`)
      .join('\n');

    const msg = `*New Shop Order Request — THE ARTIHC STUDIO*
${itemsList}

*Estimated Total:* ₹${total.toLocaleString('en-IN')}
*Name:* ${customerName || 'Customer'}
*Phone:* ${customerPhone || 'Not entered'}
*City:* ${customerCity}`;

    return `https://wa.me/917799392012?text=${encodeURIComponent(msg)}`;
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    const itemsSummary = cart.map((i) => `${i.name} (x${i.qty})`).join(', ');
    studioStore.submitEnquiry({
      name: customerName || 'Shop Customer',
      phone: customerPhone,
      email: 'shop@order.com',
      project_type: 'Shop Order: Wardrobes & Appliances',
      location: customerCity,
      area: `${cart.length} item(s)`,
      budget: `₹${total.toLocaleString('en-IN')}`,
      message: `Items requested: ${itemsSummary}`
    });
    setOrderSent(true);
    studioStore.clearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end sm:p-3 glass-menu-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Your Shopping Cart"
    >
      <div
        className="w-full max-w-md glass-glossy text-[#111111] h-[100dvh] sm:h-full sm:rounded-3xl overflow-hidden flex flex-col animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/50 to-transparent"
        />

        <div className="relative px-6 py-5 border-b border-white/55 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#111111]" />
            <h2 className="font-display text-xl font-semibold text-[#111111]">
              Your Cart ({cart.reduce((s, i) => s + i.qty, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="glass-pill w-9 h-9 rounded-full text-[#111111] flex items-center justify-center hover:border-[#111111] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex-1 overflow-y-auto p-6 space-y-5">
          {orderSent ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#13B75E]/15 text-[#0D8A44] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#111111]">Booking Sent!</h3>
              <p className="text-sm text-[#555555]">
                Thank you, {customerName || 'friend'}. Our team will call you shortly to confirm delivery and fitting.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderSent(false);
                  onClose();
                }}
                className="btn-kinetic px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-[#0F172B]"
              >
                Back to Shop
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#111111]/30 mx-auto" />
              <div className="font-display text-lg font-semibold text-[#111111]">Your cart is empty</div>
              <p className="text-xs text-[#666666] max-w-xs mx-auto">
                Add designer wardrobes, kitchen chimneys, fans, or furniture to get a quick quote or place an order.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="p-3.5 rounded-2xl glass-subcard flex gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#F4F4F4]"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-sm font-semibold text-[#111111] truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#555555] font-mono mt-0.5 tabular-nums">
                            {item.priceText}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => studioStore.removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#666666] hover:text-red-600 p-1 shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => studioStore.updateCartQty(item.id, -1)}
                          className="w-7 h-7 rounded-full border border-[#DCDCDC] bg-[#F4F4F4] text-[#111111] flex items-center justify-center hover:border-[#111111]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-semibold text-[#111111] w-6 text-center tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => studioStore.updateCartQty(item.id, 1)}
                          className="w-7 h-7 rounded-full border border-[#DCDCDC] bg-[#F4F4F4] text-[#111111] flex items-center justify-center hover:border-[#111111]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form id="bag-checkout-form" onSubmit={handleOrderSubmit} className="pt-4 border-t border-white/70 space-y-3">
                <div className="text-xs font-medium text-[#333333]">
                  Enter your details for free home measurement &amp; delivery:
                </div>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name *"
                  aria-label="Your Name"
                  className="form-input bg-white/70 backdrop-blur-md text-[#111111] border-white/80 focus:bg-white/95"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number *"
                  aria-label="Phone Number"
                  className="form-input bg-white/70 backdrop-blur-md text-[#111111] border-white/80 focus:bg-white/95"
                />
                <select
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  aria-label="City"
                  className="form-select bg-white/70 backdrop-blur-md text-[#111111] border-white/80 focus:bg-white/95"
                >
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Tirupati">Tirupati</option>
                  <option value="Other City">Other City</option>
                </select>
              </form>
            </>
          )}
        </div>

        {cart.length > 0 && !orderSent && (
          <div className="relative p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 border-t border-white/55 bg-white/25 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#444444]">Estimated Total</span>
              <span className="font-display text-xl font-semibold text-[#111111] tabular-nums">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="submit"
              form="bag-checkout-form"
              className="btn-kinetic btn-glossy-dark w-full py-3.5 rounded-full text-xs font-semibold"
            >
              Confirm Booking Request
            </button>

            <a
              href={generateWhatsAppOrder()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic w-full py-3 rounded-full glass-pill text-[#111111] text-xs font-semibold flex items-center justify-center gap-2 hover:border-[#111111]"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
