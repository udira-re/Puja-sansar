/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Lock, CreditCard, ShieldCheck, ShoppingCart, UserCheck, CheckCircle2, Flame } from 'lucide-react';
import { CartItem, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface CheckoutFlowProps {
  cart: CartItem[];
  language: Language;
  onOrderSuccess: () => void;
  onClose: () => void;
  cartTotal: number;
}

export default function CheckoutFlow({
  cart,
  language,
  onOrderSuccess,
  onClose,
  cartTotal
}: CheckoutFlowProps) {
  const t = TRANSLATIONS[language];
  const [success, setSuccess] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '',
    phone: '',
    address: '',
    city: 'Kathmandu',
    date: '2026-05-30',
    payment: 'eSewa'
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = language === 'en' ? 'Full name is required' : 'पूरा नाम राख्नुहोला';
    if (!form.phone.trim()) {
      newErrors.phone = language === 'en' ? 'WhatsApp/Mobile is required' : 'मोबाइल नम्बर आवश्यक छ';
    } else if (!/^[0-9+]{8,15}$/.test(form.phone.trim())) {
      newErrors.phone = language === 'en' ? 'Provide a valid phone coordinates' : 'कृपया सही मोबाइल नम्बर भर्नुहोस्';
    }
    if (!form.address.trim()) newErrors.address = language === 'en' ? 'Detail address is required' : 'ठेगाना विवरण खाली नछोड्नुहोस्';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
      onOrderSuccess();
    }
  };

  if (success) {
    return (
      <div 
        className="max-w-3xl mx-auto px-4 py-12 text-center space-y-6" 
        id="order-success-screen"
        role="alert"
      >
        <div className="bg-[#fffefc] border border-amber-200/80 p-8 sm:p-12 rounded-3xl shadow-lg space-y-6 max-w-xl mx-auto">
          {/* Sacred Animation Badge */}
          <div className="mx-auto bg-gradient-to-tr from-amber-500 via-orange-500 to-red-600 p-4 rounded-full w-fit text-white shadow-xl shadow-amber-500/20 animate-bounce">
            <CheckCircle2 className="h-12 w-12" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#7a480a] uppercase block">
              ॥ श्री गणेशाय नमः ॥
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-bold text-amber-950">
              {t.checkoutSuccessTitle}
            </h2>
            <p className="text-[#8c520a] font-mono text-xs font-bold bg-amber-50 border border-amber-100 py-1.5 px-3 rounded-lg inline-block">
              {language === 'en' ? 'Auspicious Booking ID: PS-2026-99182' : 'बुकिङ आईडी: PS-२०२६-९९१८२'}
            </p>
          </div>

          <p className="text-sm text-amber-900/85 leading-relaxed font-sans">
            {t.checkoutSuccessDesc}
          </p>

          <span className="block h-px bg-amber-200/50"></span>

          {/* Quick info about fast */}
          <div className="flex items-center justify-center space-x-2 text-xs text-amber-700 font-semibold bg-amber-100/40 p-3 rounded-xl border border-amber-200/20">
            <ShieldCheck className="h-4 w-4 text-emerald-600 font-extrabold" />
            <span>{language === 'en' ? 'Purity Guaranteed: Fasting Delivery Riders' : 'शुद्धताको महाव्रत: चोखो डेलिभरी सेवा'}</span>
          </div>

          <button
            onClick={onClose}
            className="w-full text-center py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl text-sm transition-all cursor-pointer"
          >
            {language === 'en' ? 'Back to Sacred Shop' : 'पसलमा फर्कनुहोस्'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8" id="checkout-container-view">
      {/* Back banner or link */}
      <div className="flex items-center space-x-3 text-sm text-amber-900">
        <button 
          onClick={onClose}
          className="hover:text-red-700 hover:underline cursor-pointer"
        >
          {language === 'en' ? 'Return to cart' : 'थैलीमा फर्कनुहोस्'}
        </button>
        <span className="text-amber-300">/</span>
        <span className="font-semibold text-[#5c3509]">{t.checkoutHeading}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Form */}
        <div className="lg:col-span-2 bg-[#fffefc] border border-amber-200/50 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-sans font-bold text-amber-950 flex items-center gap-2">
              <Lock className="h-5 w-5 text-amber-600" />
              {t.checkoutHeading}
            </h2>
            <p className="text-xs text-amber-800/80 leading-relaxed font-sans">
              {t.checkoutSub}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Devotee's Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-amber-800 uppercase font-mono">{t.checkoutFormName}</label>
              <input
                type="text"
                placeholder={language === 'en' ? 'Amit Kumar Pokharel' : 'अमित कुमार पोखरेल'}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-amber-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm text-amber-950 placeholder-amber-700/35"
              />
              {errors.name && <p className="text-[10px] font-bold text-red-600">{errors.name}</p>}
            </div>

            {/* Grid for phone and city */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-amber-800 uppercase font-mono">{t.checkoutFormPhone}</label>
                <input
                  type="text"
                  placeholder="9851XXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-amber-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm text-amber-950 placeholder-amber-700/35"
                />
                {errors.phone && <p className="text-[10px] font-bold text-red-600">{errors.phone}</p>}
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-amber-800 uppercase font-mono">{t.checkoutFormCity}</label>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full border border-amber-200 bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm text-amber-950 cursor-pointer"
                >
                  <option value="Kathmandu">Kathmandu (काठमाडौं)</option>
                  <option value="Lalitpur">Lalitpur (ललितपुर)</option>
                  <option value="Bhaktapur">Bhaktapur (भक्तपुर)</option>
                  <option value="Pokhara">Pokhara (पोखरा)</option>
                </select>
              </div>
            </div>

            {/* Shipping Address detail */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-amber-800 uppercase font-mono">{t.checkoutFormAddress}</label>
              <input
                type="text"
                placeholder={language === 'en' ? 'Baneshwor Height, opposite Shiva Mandir, Ward 10' : 'बानेश्वर हाइट, शिव मन्दिर अगाडि, वडा नं १०'}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full border border-amber-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm text-amber-950 placeholder-amber-700/35"
              />
              {errors.address && <p className="text-[10px] font-bold text-red-600">{errors.address}</p>}
            </div>

            {/* Arrival Date Preferences */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-amber-800 uppercase font-mono">{t.checkoutFormDate}</label>
              <input
                type="date"
                min="2026-05-28"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full border border-amber-200/80 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm text-amber-950 cursor-pointer"
              />
            </div>

            {/* Payment Systems option */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-amber-800 uppercase font-mono">{t.checkoutFormPayment}</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* eSewa box custom rendering */}
                <div 
                  onClick={() => setForm({ ...form, payment: 'eSewa' })}
                  className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex flex-col justify-between h-24 ${
                    form.payment === 'eSewa' 
                      ? 'border-emerald-500 bg-emerald-500/10' 
                      : 'border-amber-200 hover:border-amber-400 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm font-sans font-bold text-emerald-800">eSewa Mobile</span>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      form.payment === 'eSewa' ? 'border-emerald-600 bg-emerald-600' : 'border-amber-300'
                    }`}>
                      {form.payment === 'eSewa' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                    </div>
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded w-fit">
                    Nepal Gateway #1
                  </span>
                </div>

                {/* Khalti box custom rendering */}
                <div 
                  onClick={() => setForm({ ...form, payment: 'Khalti' })}
                  className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex flex-col justify-between h-24 ${
                    form.payment === 'Khalti' 
                      ? 'border-purple-600 bg-purple-600/10' 
                      : 'border-amber-200 hover:border-amber-400 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm font-sans font-bold text-purple-900">Khalti Wallet</span>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      form.payment === 'Khalti' ? 'border-purple-600 bg-purple-600' : 'border-amber-300'
                    }`}>
                      {form.payment === 'Khalti' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                    </div>
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded w-fit">
                    Dual Token Verify
                  </span>
                </div>

                {/* Cash on Delivery */}
                <div 
                  onClick={() => setForm({ ...form, payment: 'COD' })}
                  className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex flex-col justify-between h-24 ${
                    form.payment === 'COD' 
                      ? 'border-amber-600 bg-amber-600/10' 
                      : 'border-amber-200 hover:border-amber-400 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm font-sans font-bold text-amber-950">Cash On Delivery</span>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      form.payment === 'COD' ? 'border-amber-600 bg-amber-600' : 'border-amber-300'
                    }`}>
                      {form.payment === 'COD' && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                    </div>
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded w-fit">
                    Zero Risk Option
                  </span>
                </div>
              </div>
            </div>

            {/* Note text boxes */}
            <div className="bg-amber-100/40 border border-amber-200 p-4 rounded-xl space-y-1">
              <span className="text-xs font-bold text-amber-800 uppercase font-mono flex items-center gap-1">
                <CreditCard className="h-4 w-4" />
                Checkout Caution
              </span>
              <p className="text-[11px] text-[#704616] leading-relaxed">
                {t.checkoutNote}
              </p>
            </div>

            {/* Form actions */}
            <button
              type="submit"
              id="confirm-checkout-btn"
              className="w-full text-center py-3 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-800 hover:to-amber-700 text-white font-bold text-base sm:text-lg rounded-xl transition-all shadow-md cursor-pointer"
            >
              {t.btnPlaceOrder}
            </button>
          </form>
        </div>

        {/* Right 1 Column: Mini summary cart */}
        <div className="space-y-6">
          <div className="bg-[#fffefc] border border-amber-200/50 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-base text-amber-950 border-b border-amber-100 pb-3 flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-amber-600" />
              Order Summary
            </h3>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <span className="font-semibold text-amber-950 block">{language === 'en' ? item.product.name : item.product.nameNp}</span>
                    <span className="text-amber-600 block">Qty: {item.quantity}</span>
                  </div>
                  <span className="font-bold text-amber-900">NPR {(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-amber-100 pt-3 space-y-2 text-xs">
              <div className="flex justify-between text-amber-800">
                <span>Subtotal</span>
                <span>NPR {cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-amber-800">
                <span>Delivery Carrier</span>
                <span className="font-semibold text-emerald-700">FREE</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#3d1a03] border-t border-dashed border-amber-200 pt-2">
                <span>Total Amount</span>
                <span className="text-red-700">NPR {cartTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Secure Trust badges */}
          <div className="bg-[#fffdf2] border border-amber-200/40 rounded-xl p-4 text-center space-y-1 text-xs">
            <Lock className="h-5 w-5 text-amber-700 mx-auto" />
            <h4 className="font-bold text-amber-950">256-Bit SSL Encryption Protection</h4>
            <p className="text-[10px] text-amber-700/85">Your detailed delivery instructions and mobile contact coordinates are completely encrypted and treated with strict devotional secrecy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
