/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, ShoppingBasket, Plus, Minus, Trash2, Tag, Gift } from 'lucide-react';
import { CartItem, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface CartSummaryProps {
  cart: CartItem[];
  language: Language;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartSummary({
  cart,
  language,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onCheckout
}: CartSummaryProps) {
  const t = TRANSLATIONS[language];
  const [promoCode, setPromoCode] = React.useState('');
  const [appliedPromo, setAppliedPromo] = React.useState<string | null>(null);
  const [promoError, setPromoError] = React.useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  // Custom Discount logic
  let discount = 0;
  if (appliedPromo === 'PANDIT5') {
    discount = Math.round(subtotal * 0.05); // Save 5%
  }

  // Delivery conditions
  const deliveryFee = subtotal > 2000 || subtotal === 0 ? 0 : 150;
  const total = subtotal - discount + deliveryFee;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase().trim() === 'PANDIT5') {
      setAppliedPromo('PANDIT5');
      setPromoError('');
    } else {
      setPromoError(language === 'en' ? 'Invalid code. Try PANDIT5' : 'अमान्य कोड। PANDIT5 प्रयास गर्नुहोस्');
      setAppliedPromo(null);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-55 bg-black/60 backdrop-blur-xs flex justify-end"
      onClick={handleOverlayClick}
      id="cart-drawer-overlay"
    >
      <div 
        className="bg-amber-50 h-full w-full max-w-md flex flex-col justify-between shadow-2xl border-l border-amber-200/50 relative"
        id="cart-drawer-container"
      >
        {/* Header Drawer */}
        <div className="p-4 sm:p-6 border-b border-amber-200/60 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-amber-950">
            <ShoppingBasket className="h-5 w-5 text-amber-600" />
            <h2 className="font-sans font-bold text-lg sm:text-xl">{t.cartTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-amber-900 bg-amber-100 hover:bg-amber-200 hover:text-red-700 rounded-full transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="p-4 bg-amber-100 rounded-full text-amber-700/80">
                <ShoppingBasket className="h-12 w-12" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-[#5c3509] text-sm sm:text-base">Your basket is empty</h3>
                <p className="text-xs text-amber-800/70 max-w-xs">{t.cartEmpty}</p>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-amber-600 text-white font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer"
              >
                {language === 'en' ? 'Start Shopping' : 'पूजा सामग्री थप्नुहोस्'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div 
                  key={item.product.id}
                  className="bg-white border border-amber-200/40 rounded-2xl p-3 sm:p-4 flex gap-3 shadow-inner relative"
                >
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="h-16 w-16 object-cover rounded-xl"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=600";
                    }}
                  />
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-sans font-bold text-xs sm:text-sm text-amber-950 line-clamp-1 pr-4">
                        {language === 'en' ? item.product.name : item.product.nameNp}
                      </h4>
                      <span className="text-[10px] font-semibold text-amber-700 uppercase tracking-widest block mt-0.5">
                        NPR {item.product.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-amber-50 border border-amber-200/60 rounded-lg p-1 space-x-3 text-xs">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 rounded bg-white hover:bg-amber-100 text-amber-800 cursor-pointer shadow-xs"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-bold text-[#452205]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 rounded bg-white hover:bg-amber-100 text-amber-800 cursor-pointer shadow-xs"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-amber-800 hover:text-red-700 p-1 rounded hover:bg-red-50/50 transition-colors cursor-pointer"
                        title="Remove product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Billing Details */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-amber-200/60 bg-white space-y-4">
            
            {/* Promo coupon code entry */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono tracking-wider font-extrabold text-amber-800 uppercase flex items-center gap-1">
                <Tag className="h-3.5 w-3.5 text-amber-600" />
                Promo Code
              </span>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="e.g. PANDIT5"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 border border-amber-200/80 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-500 text-xs sm:text-sm text-amber-950 placeholder-amber-700/40"
                />
                <button
                  onClick={handleApplyPromo}
                  className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  {t.cartApply}
                </button>
              </div>
              
              {appliedPromo && (
                <p className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                  <Gift className="h-3 w-3" />
                  Code PANDIT5 (5% Off) applied! Saved NPR {discount.toLocaleString()}
                </p>
              )}
              {promoError && (
                <p className="text-[10px] font-semibold text-red-600">
                  {promoError}
                </p>
              )}

              <p className="text-[10px] font-bold text-amber-700/80 bg-amber-50 border border-amber-100 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
                <Gift className="h-3 w-3 text-amber-600" />
                <span>Coupon Hint: Use <strong className="text-red-700">PANDIT5</strong> to get 5% instant discount!</span>
              </p>
            </div>

            {/* Calculations Grid */}
            <div className="space-y-2 text-xs sm:text-sm border-t border-amber-200/40 pt-4">
              <div className="flex justify-between text-amber-900">
                <span>{t.cartSubtotal}</span>
                <span className="font-semibold">NPR {subtotal.toLocaleString()}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount</span>
                  <span>- NPR {discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-amber-900">
                <span>{t.cartDelivery}</span>
                <span className="font-semibold">
                  {deliveryFee === 0 ? 'FREE' : `NPR ${deliveryFee}`}
                </span>
              </div>

              {subtotal < 2000 && (
                <p className="text-[10px] text-amber-600/90 font-sans italic text-center">
                  Add NPR {(2000 - subtotal).toLocaleString()} more for FREE shipping delivery!
                </p>
              )}

              <div className="flex justify-between text-base sm:text-lg font-extrabold text-[#3b1c03] pt-2 border-t border-dashed border-amber-200">
                <span>Total</span>
                <span className="text-red-700">NPR {total.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout Action */}
            <button
              onClick={onCheckout}
              id="cart-checkout-btn"
              className="w-full text-center py-3 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-800 hover:to-amber-700 text-white font-bold text-sm sm:text-base rounded-xl transition-all shadow-md cursor-pointer"
            >
              {t.btnCheckout}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
