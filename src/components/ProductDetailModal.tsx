/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Star, ShoppingBag, ShieldAlert, BadgeCheck, Check } from 'lucide-react';
import { Product, Language } from '../types';
import { PRODUCTS, TRANSLATIONS } from '../data';

interface ProductDetailModalProps {
  product: Product;
  language: Language;
  onClose: () => void;
  onAddToCart: (p: Product, qty: number) => void;
  cartQuantity: number;
  onSelectProduct: (p: Product) => void;
}

export default function ProductDetailModal({
  product,
  language,
  onClose,
  onAddToCart,
  cartQuantity,
  onSelectProduct
}: ProductDetailModalProps) {
  const t = TRANSLATIONS[language];

  // Get up to 3 related products (same category, or random if none)
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.isPackage === product.isPackage)
  ).slice(0, 3);

  const handleAddToCart = () => {
    onAddToCart(product, cartQuantity + 1);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-55 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      id="product-detail-modal-overlay"
    >
      <div 
        className="bg-amber-50/90 border border-amber-200/60 max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative flex flex-col md:flex-row focus:outline-none"
        id="product-detail-modal"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white border border-amber-200/50 hover:text-red-700 rounded-full transition-colors cursor-pointer"
          aria-label="Close detail modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Side: Product Picture */}
        <div className="w-full md:w-1/2 h-64 md:h-auto bg-amber-100/30 relative">
          <img
            src={product.image}
            alt={language === 'en' ? product.name : product.nameNp}
            className="w-full h-full object-cover md:rounded-l-3xl"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1609137144814-7227fc64cc7f?auto=format&fit=crop&q=80&w=600";
            }}
          />
          {product.isPackage && (
            <div className="absolute bottom-4 left-4 bg-red-600/90 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-md shadow-sm">
              {language === 'en' ? 'Authentic Assembly' : 'शास्त्र प्रमाणित'}
            </div>
          )}
        </div>

        {/* Right Side: Specifications and details */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Tag/Breadcrumb */}
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#7a480a] uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-200/50">
              {product.category}
            </span>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-sans font-bold text-amber-950 pr-4">
              {language === 'en' ? product.name : product.nameNp}
            </h2>

            {/* Price & Rating */}
            <div className="flex items-center space-x-4 border-b border-amber-200/40 pb-4">
              <span className="text-xl sm:text-2xl font-bold text-red-700">
                NPR {product.price.toLocaleString()}
              </span>
              <span className="text-amber-300">|</span>
              <div className="flex items-center space-x-1 bg-white border border-amber-200 rounded-lg px-2 py-0.5 shadow-xs">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                <span className="text-sm font-bold text-amber-900">{product.rating}</span>
                <span className="text-xs text-amber-600/70">(45 reviews)</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-amber-900/80 leading-relaxed">
              {language === 'en' ? product.description : product.descriptionNp}
            </p>

            {/* Included Items list (for packages) */}
            {product.isPackage && (product.includedItems || product.includedItemsNp) && (
              <div className="bg-white/80 border border-amber-200/50 p-4 rounded-2xl space-y-2 max-h-48 overflow-y-auto shadow-inner">
                <h4 className="text-xs font-extrabold uppercase font-mono tracking-wider text-amber-800">
                  {t.prodDetailIncluded}
                </h4>
                <ul className="text-xs text-amber-900 space-y-1.5">
                  {(language === 'en' ? product.includedItems : product.includedItemsNp)?.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 font-bold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Usage Instructions */}
            <div className="space-y-1 text-xs">
              <h4 className="font-extrabold uppercase font-mono tracking-wider text-amber-800">
                {t.prodDetailInstructions}
              </h4>
              <p className="text-amber-900/85 bg-amber-100/20 p-3 rounded-xl border border-amber-200/30 leading-relaxed font-sans">
                {language === 'en' ? product.usageInstructions : product.usageInstructionsNp}
              </p>
            </div>

            {/* Suited for */}
            <div className="space-y-1 text-xs pb-2 border-b border-amber-200/40">
              <h4 className="font-extrabold uppercase font-mono tracking-wider text-[#73430a]">
                {t.prodDetailSuited}
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(language === 'en' ? product.pujaSuited : product.pujaSuitedNp).map((tag, idx) => (
                  <span key={idx} className="bg-amber-100 ring-1 ring-amber-200/60 text-amber-950 font-medium px-2 py-0.5 rounded text-[10px]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

          <div className="space-y-4 pt-2">
            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={handleAddToCart}
                id="modal-add-to-cart-action-btn"
                className="flex-1 flex items-center justify-center space-x-2 py-3 px-6 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl transition-all shadow-md cursor-pointer shadow-amber-500/20"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {cartQuantity > 0 
                    ? `${t.btnAddToCart} (${cartQuantity})`
                    : t.btnAddToCart
                  }
                </span>
              </button>
            </div>

            {/* Related products recommendation */}
            {related.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-[#633908]">
                  {t.prodRelatedTitle}
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {related.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => onSelectProduct(item)}
                      className="border border-amber-200/40 hover:border-amber-400 bg-white p-1.5 rounded-lg text-center cursor-pointer transition-all hover:shadow-xs group"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-12 object-cover rounded-md"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=600";
                        }}
                      />
                      <span className="block text-[9px] font-bold text-[#472605] truncate mt-1 group-hover:text-red-700">
                        {language === 'en' ? item.name : item.nameNp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
