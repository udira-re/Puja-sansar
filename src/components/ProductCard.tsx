/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ShoppingBag, Plus, Minus, Eye, Heart } from 'lucide-react';
import { Product, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface ProductCardProps {
  product: Product;
  language: Language;
  onViewDetail: (p: Product) => void;
  onAddToCart: (p: Product, qty: number) => void;
  cartQuantity: number;
  isFavorite?: boolean;
  onToggleFavorite?: (product: Product, e: React.MouseEvent) => void;
}

export default function ProductCard({
  product,
  language,
  onViewDetail,
  onAddToCart,
  cartQuantity,
  isFavorite = false,
  onToggleFavorite
}: ProductCardProps) {
  const t = TRANSLATIONS[language];

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, cartQuantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartQuantity > 1) {
      onAddToCart(product, cartQuantity - 1);
    } else {
      onAddToCart(product, 0); // Remove from cart
    }
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, 1);
  };

  return (
    <div 
      className="bg-white border border-amber-200/50 hover:border-amber-400 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-md cursor-pointer group flex flex-col justify-between"
      onClick={() => onViewDetail(product)}
      id={`product-card-${product.id}`}
    >
      <div className="relative">
        {/* Package Badge */}
        {product.isPackage && (
          <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-600 to-amber-500 text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {language === 'en' ? 'Complete Kit' : 'पूजा सामग्री सेट'}
          </div>
        )}

        {/* Favorite heart button */}
        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(product, e);
            }}
            className="absolute top-3 right-3 z-10 p-2 rounded-full cursor-pointer transition-all bg-white/90 hover:bg-white border border-amber-100 shadow-xs hover:scale-115 active:scale-95 group/fav"
            aria-label="Add to favorites"
          >
            <Heart 
              className={`h-4 w-4 transition-colors ${
                isFavorite 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-amber-800 group-hover/fav:text-red-500'
              }`} 
            />
          </button>
        )}

        {/* Product Image Holder with Custom Fallback Layer */}
        <div className="h-44 sm:h-52 w-full overflow-hidden bg-amber-50/50 relative">
          <img
            src={product.image}
            alt={language === 'en' ? product.name : product.nameNp}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              // Graceful local background color fallback in case of connection failure
              e.currentTarget.src = "https://images.unsplash.com/photo-1609137144814-7227fc64cc7f?auto=format&fit=crop&q=80&w=600";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button 
              className="bg-white/90 text-amber-950 p-2.5 rounded-full hover:bg-white transition-all shadow-md flex items-center justify-center cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetail(product);
              }}
              title="View sacred details"
            >
              <Eye className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          {/* Category breadcrumb */}
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#7a480a] uppercase">
            {product.category}
          </span>

          <h3 className="font-sans font-bold text-sm sm:text-base text-amber-950 line-clamp-1 group-hover:text-red-700 transition-colors">
            {language === 'en' ? product.name : product.nameNp}
          </h3>

          <p className="text-xs text-amber-800/70 line-clamp-2 leading-relaxed font-sans">
            {language === 'en' ? product.description : product.descriptionNp}
          </p>
        </div>

        <div className="space-y-3">
          {/* Price & Rating Bar */}
          <div className="flex justify-between items-center bg-amber-50/40 border border-amber-100/50 p-2 rounded-xl">
            <div className="flex flex-col">
              <span className="text-[8px] font-mono tracking-widest uppercase text-amber-600 font-bold">Price</span>
              <span className="text-base font-bold text-red-700 font-sans">
                NPR {product.price.toLocaleString()}
              </span>
            </div>
            
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-mono tracking-widest uppercase text-amber-600 font-bold">Rating</span>
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                <span className="text-xs font-bold text-[#573612]">{product.rating}</span>
              </div>
            </div>
          </div>

          {/* Cart Quantity Operations or Trigger */}
          <div className="pt-1">
            {cartQuantity > 0 ? (
              <div className="flex items-center justify-between bg-amber-100/70 border border-amber-200 rounded-xl px-2 py-1.5 shadow-sm">
                <button
                  type="button"
                  onClick={handleDecrement}
                  className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-900 hover:bg-amber-50 cursor-pointer shadow-xs transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </button>
                <span className="text-sm font-extrabold text-[#472205] px-4">
                  {cartQuantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-900 hover:bg-amber-50 cursor-pointer shadow-xs transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAddClick}
                id={`add-to-cart-btn-${product.id}`}
                className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-sm cursor-pointer shadow-amber-500/10"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{t.btnAddToCart}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
