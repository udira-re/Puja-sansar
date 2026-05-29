/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, ShoppingCart, Globe, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({
  language,
  setLanguage,
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  searchQuery,
  setSearchQuery
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const t = TRANSLATIONS[language];

  const navItems = [
    { id: 'home', label: t.navHome },
    { id: 'shop', label: t.navShop },
    { id: 'priests', label: t.navPriest },
    { id: 'blog', label: t.navBlog },
    { id: 'calendar', label: t.navCalendar }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-sm transition-all shadow-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => { setActiveTab('home'); setSearchQuery(''); }}
            id="brand-logo"
          >
            <div className="bg-gradient-to-br from-orange-500 to-orange-700 w-10 h-10 flex items-center justify-center text-white rounded-xl shadow-md shadow-orange-100 font-serif font-extrabold text-[1.35rem] leading-none select-none">
              ॐ
            </div>
            <div>
              <span className="font-serif font-bold text-xl md:text-2xl tracking-tight text-orange-700">
                Puja<span className="text-orange-500">Sansar</span>
              </span>
              <span className="block text-[9px] font-mono tracking-widest text-[#8c520a] uppercase hidden sm:block">
                Devotion • Purity • Trust
              </span>
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder={t.btnSearchPlaceholder}
                value={searchQuery}
                aria-label={t.btnSearchPlaceholder}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'shop' && activeTab !== 'home') {
                    setActiveTab('shop');
                  }
                }}
                className="w-full bg-orange-50/40 border border-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-full py-2 pl-4 pr-10 text-sm text-gray-800 placeholder-gray-400"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Right Action Utilities (Desktop) */}
          <div className="hidden lg:flex items-center space-x-6">
            <nav className="flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSearchQuery('');
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === item.id 
                      ? 'text-orange-700 bg-orange-100/70 border-b-2 border-orange-600'
                      : 'text-gray-650 hover:text-orange-700 hover:bg-orange-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <span className="h-5 w-px bg-orange-100"></span>

            {/* Language Selection Toggle */}
            <div className="flex items-center space-x-1 border border-orange-200 bg-white/70 rounded-full px-2 py-1">
              <Globe className="h-3.5 w-3.5 text-orange-600" />
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 text-xs font-semibold rounded-full cursor-pointer transition-colors ${
                  language === 'en' ? 'bg-orange-600 text-white shadow-sm' : 'text-gray-600 hover:bg-orange-50'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('np')}
                className={`px-2 py-0.5 text-xs font-semibold rounded-full cursor-pointer transition-colors ${
                  language === 'np' ? 'bg-orange-600 text-white shadow-sm' : 'text-gray-600 hover:bg-orange-50'
                }`}
              >
                नेपाली
              </button>
            </div>

            {/* Cart Icon trigger */}
            <button
              onClick={openCart}
              id="cart-trigger-btn"
              className="relative p-2.5 rounded-full bg-gradient-to-r from-orange-50 to-white border border-orange-100 hover:border-orange-300 hover:shadow-sm cursor-pointer transition-all group shadow-sm shadow-orange-100/50"
            >
              <ShoppingCart className="h-5 w-5 text-orange-700 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white shadow-md shadow-orange-200 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile elements (Cart, Language Toggle, and Hamburger Menu) */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Mobile language switch */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'np' : 'en')}
              className="p-2 rounded-lg text-amber-900 bg-amber-100/50 hover:bg-amber-100 text-xs font-bold transition-all cursor-pointer"
            >
              <span className="flex items-center gap-1">
                <Globe className="h-3.5 w-3.5" />
                {language === 'en' ? 'नेपाली' : 'EN'}
              </span>
            </button>

            {/* Mobile Cart */}
            <button
              onClick={openCart}
              id="mobile-cart-trigger"
              className="relative p-2 rounded-lg bg-amber-100/50 hover:bg-amber-100 text-amber-900 cursor-pointer transition-all"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Nav Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-amber-900 bg-amber-100/50 hover:bg-amber-100 cursor-pointer transition-all"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-amber-200/50 bg-amber-50 px-4 pt-2 pb-6 space-y-4 shadow-inner">
          {/* Mobile search bar */}
          <div className="relative w-full my-2">
            <input
              type="text"
              placeholder={t.btnSearchPlaceholder}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'shop' && activeTab !== 'home') {
                  setActiveTab('shop');
                }
              }}
              className="w-full bg-white border border-amber-200 focus:outline-none focus:ring-1 focus:ring-amber-500 rounded-full py-2 pl-4 pr-10 text-sm text-[#4a2e0c]"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-amber-700" />
            </div>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSearchQuery('');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold cursor-pointer transition-all ${
                  activeTab === item.id
                    ? 'text-red-700 bg-amber-100 border-l-4 border-red-600'
                    : 'text-amber-900 hover:bg-amber-100/40 hover:text-red-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
