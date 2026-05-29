/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ShieldCheck, Languages, Calendar, GraduationCap, X, CheckCircle2, ChevronRight, ShoppingCart, Heart } from 'lucide-react';
import { Priest, Language, Product } from '../types';
import { PRODUCTS, TRANSLATIONS } from '../data';

interface PriestCardProps {
  priest: Priest;
  language: Language;
  onBook: (p: Priest) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (priest: Priest, e: React.MouseEvent) => void;
}

export function PriestCard({ priest, language, onBook, isFavorite = false, onToggleFavorite }: PriestCardProps) {
  const t = TRANSLATIONS[language];

  return (
    <div 
      className="bg-white border border-amber-200/50 hover:border-amber-400 rounded-3xl overflow-hidden transition-all hover:shadow-md cursor-pointer flex flex-col justify-between"
      id={`priest-card-${priest.id}`}
    >
      <div className="relative">
        <img 
          src={priest.image} 
          alt={priest.name} 
          className="h-56 sm:h-64 w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Priest photo placeholder fallback
            e.currentTarget.src = "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=600";
          }}
        />
        {/* Favorite heart button */}
        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(priest, e);
            }}
            className="absolute top-3 left-3 z-10 p-2 rounded-full cursor-pointer transition-all bg-white/90 hover:bg-white border border-amber-100 shadow-xs hover:scale-115 active:scale-95 group/fav"
            aria-label="Add priest to favorites"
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
        {/* Rating overlay badge */}
        <div className="absolute top-3 right-3 bg-white/95 border border-amber-200 shadow-sm rounded-full px-2.5 py-0.5 flex items-center space-x-1">
          <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 font-extrabold" />
          <span className="text-xs font-bold text-amber-950">{priest.rating}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Tag breadcrumb */}
          <span className="text-[9px] font-mono font-bold tracking-widest text-[#7a480a] uppercase bg-amber-100/50 px-2.5 py-1 rounded-full border border-amber-200/30">
            {language === 'en' ? priest.location : priest.locationNp}
          </span>

          <h3 className="font-sans font-extrabold text-base sm:text-lg text-amber-950">
            {priest.name}
          </h3>

          <div className="flex items-center space-x-1.5 text-xs text-amber-900 font-sans">
            <GraduationCap className="h-4 w-4 text-amber-600 shrink-0" />
            <span>{t.priestExpYrs.replace('{yrs}', priest.experience.toString())}</span>
          </div>

          <div className="flex items-start space-x-1.5 text-xs text-amber-700/90 font-sans">
            <Languages className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <span className="line-clamp-1">{priest.languages.join(', ')}</span>
          </div>

          {/* Bio text */}
          <p className="text-xs text-amber-800/80 leading-relaxed line-clamp-2">
            {language === 'en' ? priest.bio : priest.bioNp}
          </p>

          {/* Specialties map */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {(language === 'en' ? priest.specialties : priest.specialtiesNp).map((spec, i) => (
              <span key={i} className="bg-amber-50 border border-amber-100 text-[#613608] text-[10px] py-0.5 px-2 rounded-md">
                {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-2">
          {/* Card footer (Price & button) */}
          <div className="flex justify-between items-center bg-amber-100/30 border border-amber-200/40 p-3 rounded-2xl">
            <div className="flex flex-col">
              <span className="text-[8px] font-mono text-amber-600 uppercase font-bold">Standard Dakshina</span>
              <span className="text-sm font-bold text-red-700">
                NPR {priest.pricePerDay.toLocaleString()} {language === 'en' ? '/ day' : '/ दिन'}
              </span>
            </div>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onBook(priest);
              }}
              id={`book-priest-btn-${priest.id}`}
              className="bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white font-bold text-xs sm:text-sm py-2 px-4 rounded-xl transition-all shadow-sm cursor-pointer shadow-amber-500/10"
            >
              {t.btnBookNow}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Scheduling Form Popup
interface PriestBookingModalProps {
  priest: Priest;
  language: Language;
  onClose: () => void;
  onConfirmBooking: (booking: any) => void;
  onAddProductToCart: (product: Product, quantity: number) => void;
}

export function PriestBookingModal({
  priest,
  language,
  onClose,
  onConfirmBooking,
  onAddProductToCart
}: PriestBookingModalProps) {
  const t = TRANSLATIONS[language];
  const [success, setSuccess] = React.useState(false);
  
  // States of booking form
  const [specialty, setSpecialty] = React.useState(priest.specialties[0]);
  const [date, setDate] = React.useState(priest.availableDates[0] || '2026-05-30');
  const [bookingLocation, setBookingLocation] = React.useState('');
  const [specialRequest, setSpecialRequest] = React.useState('');
  const [includePackage, setIncludePackage] = React.useState(false);
  const [addPackageSuccessText, setAddPackageSuccessText] = React.useState('');

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  // Match priest specialty to recommended package
  const getRecommendedPackage = (): Product | undefined => {
    if (specialty.toLowerCase().includes('satyanarayan')) {
      return PRODUCTS.find(p => p.id === 'pkg-satyanarayan');
    }
    if (specialty.toLowerCase().includes('lakshmi')) {
      return PRODUCTS.find(p => p.id === 'pkg-lakshmi');
    }
    if (specialty.toLowerCase().includes('griha pravesh')) {
      return PRODUCTS.find(p => p.id === 'pkg-griha');
    }
    if (specialty.toLowerCase().includes('rudri')) {
      return PRODUCTS.find(p => p.id === 'pkg-rudri');
    }
    return PRODUCTS.find(p => p.category === 'packages'); // generic packages fallback
  };

  const recPackage = getRecommendedPackage();

  const handleBookingConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingLocation.trim()) {
      setErrors({ location: language === 'en' ? 'Ritual location address is required' : 'पूजा गरिने ठाउँको ठेगाना अति आवश्यक छ' });
      return;
    }

    if (includePackage && recPackage) {
      onAddProductToCart(recPackage, 1);
    }

    setSuccess(true);
  };

  if (success) {
    return (
      <div 
        className="fixed inset-0 z-55 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        id="booking-success-modal"
      >
        <div className="bg-[#fffefc] border border-amber-200 p-8 rounded-3xl max-w-lg w-full text-center space-y-5 shadow-2xl relative">
          <div className="mx-auto bg-gradient-to-tr from-[#9c7503] to-[#421d05] p-3.5 rounded-full w-fit text-amber-100 shadow-lg animate-bounce">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="space-y-1">
            <h3 className="font-sans font-bold text-xl sm:text-2xl text-amber-950">
              {t.priestSuccessTitle}
            </h3>
            <span className="text-[10px] font-mono tracking-widest text-[#7a480a] uppercase block">
              ॥ कल्याणं भवतु ॥
            </span>
          </div>

          <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-sans px-2">
            {t.priestSuccessDesc.replace('{priest}', priest.name).replace('{date}', date)}
          </p>

          <span className="block h-px bg-amber-200/50 my-6"></span>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => {
                setSuccess(false);
                onClose();
              }}
              className="flex-1 text-center py-2 bg-gradient-to-r from-red-700 to-amber-600 text-white font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer"
            >
              {language === 'en' ? 'Done' : 'सम्पन्न भयो'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-55 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      id="booking-modal-overlay"
    >
      <div className="bg-amber-50 max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl shadow-2xl relative border border-amber-200/40 p-6 sm:p-8 space-y-6" id="booking-modal">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white hover:bg-amber-100 border border-amber-200 text-amber-950 rounded-full cursor-pointer transition-colors"
          aria-label="Close scheduler"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Heading */}
        <div className="space-y-1.5 border-b border-amber-200/45 pb-4">
          <span className="text-[9px] font-mono tracking-widest text-[#7a480a] uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-200/50">
            {t.priestBookingDrawerTitle}
          </span>
          <h2 className="text-xl sm:text-2xl font-sans font-bold text-amber-950">
            Book {priest.name}
          </h2>
          <p className="text-xs text-amber-800/80 leading-relaxed font-sans">
            Configure auspicious hours and coordinate your sacred Vedic prayers with the Pandit below.
          </p>
        </div>

        <form onSubmit={handleBookingConfirm} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Specialty Selection */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-amber-800 uppercase font-mono">Select Puja Specialty</label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full border border-amber-200 bg-white rounded-xl px-3 py-2 text-xs sm:text-sm text-amber-950 cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-500"
              >
                {(language === 'en' ? priest.specialties : priest.specialtiesNp).map((spec, i) => (
                  <option key={i} value={priest.specialties[i]}>{spec}</option>
                ))}
              </select>
            </div>

            {/* Date Selection */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-amber-800 uppercase font-mono">Select Auspicious Date</label>
              <select
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-amber-200 bg-white rounded-xl px-3 py-2 text-xs sm:text-sm text-amber-950 cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-500"
              >
                {priest.availableDates.map((availDate, idx) => (
                  <option key={idx} value={availDate}>
                    {new Date(availDate).toLocaleDateString(language === 'en' ? 'en-US' : 'ne', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Location details */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-amber-800 uppercase font-mono">Ritual Location (Street, City)</label>
            <input
              type="text"
              placeholder={language === 'en' ? 'Baneshwor, Kathmandu' : 'बानेश्वर, काठमाडौं'}
              value={bookingLocation}
              onChange={(e) => setBookingLocation(e.target.value)}
              className="w-full border border-amber-200 bg-white rounded-xl px-4 py-2 text-xs sm:text-sm text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            {errors.location && <p className="text-[10px] font-bold text-red-600">{errors.location}</p>}
          </div>

          {/* Special Requests */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-amber-800 uppercase font-mono">Special request or Astrological Zodiac sign (Kundali details)</label>
            <textarea
              rows={2}
              placeholder={language === 'en' ? 'Any specific details like Vastu orientation, special threads, or time requirements...' : 'कुनै विशेष मागहरू जस्तै समय, गोत्र वा नक्षत्र सम्बन्धी जानकारी...'}
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              className="w-full border border-amber-200 bg-white rounded-xl px-4 py-2 text-xs sm:text-sm text-amber-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {/* ADDON SUGGESTION: ADD TO CART PUJA PACKAGE */}
          {recPackage && (
            <div className="bg-gradient-to-r from-amber-500/10 via-[#7a480a]/5 to-red-500/5 border border-amber-300 rounded-2xl p-4 space-y-3 shadow-inner">
              <div className="flex items-start space-x-3">
                <img 
                  src={recPackage.image} 
                  alt={recPackage.name} 
                  className="h-16 w-16 object-cover rounded-xl border border-amber-200"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=600";
                  }}
                />
                
                <div className="space-y-1 select-none flex-1">
                  <span className="text-[9px] font-bold uppercase font-mono text-amber-800 tracking-wider flex items-center gap-1">
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Recommended Puja Kit Bundle Addon
                  </span>
                  
                  <h4 className="text-xs sm:text-sm font-bold text-amber-950">
                    {language === 'en' ? recPackage.name : recPackage.nameNp}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-amber-800">
                    {language === 'en' 
                      ? `Make your ritual fully structured. Add the Pandit's recommended samagri kit for an extra NPR ${recPackage.price.toLocaleString()} only.`
                      : `पूजालाई व्यवस्थित बनाउनुहोस्। पण्डितजीले सिफारिस गर्नुभएको मन्त्रोउच्चारित सामग्री केवल थप NPR ${recPackage.price.toLocaleString()} मा कार्टमा थप्नुहोस्।`}
                  </p>
                </div>
              </div>

              {/* Checkbox trigger */}
              <label className="flex items-center space-x-2 text-xs font-bold text-amber-950 border-t border-amber-200/50 pt-2.5 cursor-pointer selector-checkbox">
                <input 
                  type="checkbox" 
                  checked={includePackage}
                  onChange={(e) => setIncludePackage(e.target.checked)}
                  className="w-4 h-4 border border-amber-300 text-amber-600 rounded bg-white"
                />
                <span>Include recommmeded Puja Kit Bundle in my shopping cart</span>
              </label>
            </div>
          )}

          {/* Dakshina calculations */}
          <div className="bg-amber-900 text-amber-50 p-4 rounded-2xl space-y-2 text-xs relative overflow-hidden">
            <span className="text-[8px] font-mono tracking-widest text-amber-300 uppercase font-bold block">Estimated Dakshina Breakup</span>
            <div className="flex justify-between font-bold border-b border-amber-800 pb-2">
              <span>{priest.name} Per-day Fee</span>
              <span>NPR {priest.pricePerDay.toLocaleString()}</span>
            </div>
            
            {includePackage && recPackage && (
              <div className="flex justify-between border-b border-amber-800 pb-2 text-amber-300 font-semibold text-[11px]">
                <span>Addon: {language === 'en' ? recPackage.name : recPackage.nameNp}</span>
                <span>NPR {recPackage.price.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between text-base font-extrabold text-amber-100 pt-1">
              <span>Total Estimated dakshina cost</span>
              <span className="text-red-300">
                NPR {(priest.pricePerDay + (includePackage && recPackage ? recPackage.price : 0)).toLocaleString()}
              </span>
            </div>
          </div>

          <button
            type="submit"
            id="modal-confirm-booking-btn"
            className="w-full text-center py-3 bg-amber-500 hover:bg-amber-600 font-bold text-white rounded-xl text-xs sm:text-sm transition-all cursor-pointer shadow-md shadow-amber-500/20"
          >
            {language === 'en' ? 'Confirm and Send Request' : 'बुकिङ सङ्कल्प सुरक्षित गर्नुहोस्'}
          </button>
        </form>
      </div>
    </div>
  );
}
