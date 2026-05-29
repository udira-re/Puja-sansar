/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ShieldCheck, Truck, RotateCcw, Clock } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface FooterProps {
  language: Language;
  setActiveTab: (tab: string) => void;
}

export default function Footer({ language, setActiveTab }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-[#1f1205] text-amber-50 relative overflow-hidden" id="app-footer">
      {/* Sacred mandala line-art vector background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none flex items-center justify-center z-0 overflow-hidden">
        <svg className="w-[800px] h-[800px] text-amber-400 rotate-animation" fill="none" viewBox="0 0 200 200" stroke="currentColor" strokeWidth="0.3">
          <circle cx="100" cy="100" r="95" strokeDasharray="2,2" />
          <circle cx="100" cy="100" r="80" />
          <circle cx="100" cy="100" r="65" />
          <circle cx="100" cy="100" r="50" strokeDasharray="1,2" />
          <circle cx="100" cy="100" r="35" />
          <circle cx="100" cy="100" r="20" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x2 = 100 + 95 * Math.cos(angle);
            const y2 = 100 + 95 * Math.sin(angle);
            return <line key={i} x1="100" y1="100" x2={x2} y2={y2} />;
          })}
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const cx = 100 + 65 * Math.cos(angle);
            const cy = 100 + 65 * Math.sin(angle);
            return <circle key={i} cx={cx} cy={cy} r="5" strokeDasharray="1,1" />;
          })}
        </svg>
      </div>

      {/* Devotional Trust Badges bar */}
      <div className="border-b border-amber-900/60 bg-[#160c02]/90 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left">
            
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-3 lg:space-y-0 lg:space-x-4">
              <div className="p-3 bg-amber-500/10 rounded-full text-amber-400">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">{t.badgeAuthentic}</h4>
                <p className="text-xs text-amber-200/70 mt-1">{t.descAuthentic}</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-3 lg:space-y-0 lg:space-x-4">
              <div className="p-3 bg-amber-500/10 rounded-full text-amber-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">{t.badgePriests}</h4>
                <p className="text-xs text-amber-200/70 mt-1">{t.descPriests}</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-3 lg:space-y-0 lg:space-x-4">
              <div className="p-3 bg-amber-500/10 rounded-full text-amber-400">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">{t.badgeSecure}</h4>
                <p className="text-xs text-amber-200/70 mt-1">{t.descSecure}</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-3 lg:space-y-0 lg:space-x-4">
              <div className="p-3 bg-amber-500/10 rounded-full text-amber-400">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-amber-300 uppercase">{t.badgeDelivery}</h4>
                <p className="text-xs text-amber-200/70 mt-1">{t.descDelivery}</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-orange-500 to-orange-700 w-8 h-8 flex items-center justify-center text-white rounded-lg font-serif font-bold text-md leading-none select-none shadow-sm">
                ॐ
              </div>
              <span className="font-sans font-bold text-xl tracking-tight bg-gradient-to-r from-red-400 to-amber-300 bg-clip-text text-transparent">
                {t.brandName}
              </span>
            </div>
            <p className="text-sm text-amber-200/70 leading-relaxed">
              {language === 'en' 
                ? 'PujaSansar is Nepal’s premier online ecosystem connecting devotees with highly screened Vedic pandits, organic handpicked Samagris, and scripturally customized puja packages.'
                : 'पूजासंसार नेपालकै पहिलो डिजिटल सेवा हो जसले श्रद्धालु भक्तजनहरूलाई अनुभवी वैदिक पण्डित, कञ्चन पूजा सामग्री र शास्त्र अनुसार पूजा प्याकेज उपलब्ध गराउँछ।'}
            </p>
            <div>
              <span className="block text-xs text-amber-200 font-semibold mb-2">Our Locations:</span>
              <span className="text-xs text-amber-200/60 block">Kathmandu • Lalitpur • Bhaktapur • Pokhara</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h4 className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-3">
              {language === 'en' ? 'Quick Links' : 'महत्वपूर्ण लिङ्कहरू'}
            </h4>
            <ul className="space-y-2.5 text-sm text-amber-200/80">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  {t.navHome}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  {t.navShop}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('priests')} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  {t.navPriest}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('blog')} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  {t.navBlog}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calendar')} className="hover:text-amber-300 transition-colors cursor-pointer text-left">
                  {t.navCalendar}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Registration Support */}
          <div>
            <h4 className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-3">
              {language === 'en' ? 'For Pandits & Priests' : 'पण्डित संजाल'}
            </h4>
            <div className="space-y-3">
              <p className="text-sm text-amber-200/70">
                {language === 'en'
                  ? 'Are you a certified Pandit? Partner with PujaSansar to serve devotees across Nepal.'
                  : 'के तपाई कर्मकाण्ड सम्पन्न गराउने पण्डित हुनुहुन्छ ? पूजासंसारमा दर्ता गरी भक्तजनहरूलाई सेवा प्रदान गर्नुहोस्।'}
              </p>
              <button 
                onClick={() => alert(language === 'en' ? 'Pandit Registration Portal opening soon. Contact support@pujasansar.com' : 'पण्डित दर्ता प्रणाली चाँडै खुल्नेछ। help@pujasansar.com मा सम्पर्क गर्नुहोस्')}
                className="w-full text-center px-4 py-2 bg-amber-600/20 text-amber-300 border border-amber-600/40 hover:bg-amber-600/40 rounded-lg text-sm font-semibold transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Register as Pandit' : 'पण्डित दर्ता गर्नुहोस्'}
              </button>
              <div className="pt-2 text-xs text-amber-200/50">
                <span>Support Line: 9851000000 / 01-4400000</span>
              </div>
            </div>
          </div>

          {/* Column 4: Payment Partners */}
          <div>
            <h4 className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-3">
              {language === 'en' ? 'Digital Partners' : 'डिजिटल भुक्तानी सहयात्री'}
            </h4>
            <p className="text-xs text-amber-200/60 mb-4">
              {language === 'en' ? 'We support secure digital transactions and easy cash handovers.' : 'सुरक्षित डिजिटल कारोबारका लागि लोकप्रिय माध्यमहरू सपोर्ट गर्दछ।'}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {/* eSewa */}
              <div className="flex items-center space-x-1 border border-emerald-950/40 bg-emerald-950/30 px-3 py-1.5 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-bold text-emerald-300 font-sans tracking-wide">eSewa</span>
              </div>
              {/* Khalti */}
              <div className="flex items-center space-x-1 border border-purple-950/40 bg-purple-950/30 px-3 py-1.5 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span className="text-xs font-bold text-purple-300 font-sans tracking-wide">Khalti</span>
              </div>
              {/* COD */}
              <div className="flex items-center space-x-1 border border-amber-950/40 bg-amber-950/30 px-3 py-1.5 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span className="text-xs font-bold text-amber-300 font-sans tracking-wide">COD</span>
              </div>
            </div>
          </div>

        </div>

        <span className="block h-px bg-amber-900/60 my-8"></span>

        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-xs text-amber-200/40">
          <p>© {new Date().getFullYear()} {t.brandName} Nepal Inc. Developed with Devotion.</p>
          <div className="flex space-x-4">
            <span className="hover:text-amber-200 transition-colors cursor-pointer">Terms of Purity</span>
            <span className="hover:text-amber-200 transition-colors cursor-pointer">Privacy Vow</span>
            <span className="hover:text-amber-200 transition-colors cursor-pointer">Nepal Standards Govt #2214/C</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
