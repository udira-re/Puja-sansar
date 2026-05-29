/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Flame, 
  Sparkles, 
  Gift, 
  Wind, 
  Compass, 
  ShoppingBag, 
  Star, 
  TrendingUp, 
  ArrowRight,
  BookOpen,
  MapPin,
  Calendar,
  Layers,
  Heart,
  Flower,
  ChevronRight
} from 'lucide-react';

import { Product, Priest, BlogPost, CalendarEvent, CartItem, Language } from './types';
import { PRODUCTS, PRIESTS, BLOGS, CATEGORIES, TRANSLATIONS } from './data';

import Header from './components/Header';
import Footer from './components/Footer';
import HinduCalendar from './components/HinduCalendar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartSummary from './components/CartSummary';
import CheckoutFlow from './components/CheckoutFlow';
import { PriestCard, PriestBookingModal } from './components/PriestCard';
import { BlogCard, BlogReaderModal } from './components/BlogCard';

export default function App() {
  const [language, setLanguage] = React.useState<Language>('en');
  const [activeTab, setActiveTab] = React.useState<string>('home');
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  
  // Filtering & Sorting State
  const [categoryFilter, setCategoryFilter] = React.useState<string>('all');
  const [sortBy, setSortBy] = React.useState<string>('popular');

  // Priest filters
  const [priestLocation, setPriestLocation] = React.useState<string>('all');
  const [priestSpecialty, setPriestSpecialty] = React.useState<string>('all');
  const [priestLanguage, setPriestLanguage] = React.useState<string>('all');

  // Interactive drawercodes
  const [isCartOpen, setIsCartOpen] = React.useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [selectedPriest, setSelectedPriest] = React.useState<Priest | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = React.useState<BlogPost | null>(null);

  // Favorites state list
  const [favoriteProducts, setFavoriteProducts] = React.useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('fav_products') || '[]');
    } catch {
      return [];
    }
  });

  const [favoritePriests, setFavoritePriests] = React.useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('fav_priests') || '[]');
    } catch {
      return [];
    }
  });

  // Persist to local storage
  React.useEffect(() => {
    localStorage.setItem('fav_products', JSON.stringify(favoriteProducts));
  }, [favoriteProducts]);

  React.useEffect(() => {
    localStorage.setItem('fav_priests', JSON.stringify(favoritePriests));
  }, [favoritePriests]);

  const handleToggleProductFavorite = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavoriteProducts((prev) =>
      prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
  };

  const handleTogglePriestFavorite = (priest: Priest, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavoritePriests((prev) =>
      prev.includes(priest.id) ? prev.filter((id) => id !== priest.id) : [...prev, priest.id]
    );
  };

  const t = TRANSLATIONS[language];

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (quantity <= 0) {
        return prevCart.filter((item) => item.product.id !== product.id);
      }
      if (existing) {
        return prevCart.map((item) => 
          item.product.id === product.id ? { ...item, quantity } : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((item) => item.product.id !== productId);
      }
      return prevCart.map((item) => 
        item.product.id === productId ? { ...item, quantity } : item
      );
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Total calculated basket variables
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  let discountValue = 0;
  
  // Apply a custom virtual discount if a package exists and coupon code rules are met
  const hasPromoApplied = true; // Auto check setup
  const totalWithShipping = cartSubtotal > 2000 || cartSubtotal === 0 ? cartSubtotal : cartSubtotal + 150;

  // Filter products by category, search criteria
  const getFilteredProducts = () => {
    let result = [...PRODUCTS];

    // Category lock
    if (categoryFilter !== 'all') {
      result = result.filter((p) => p.category === categoryFilter);
    }

    // Search validation space
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((p) => 
        p.name.toLowerCase().includes(query) || 
        p.nameNp.includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.descriptionNp.includes(query)
      );
    }

    // Sorting implementations
    if (sortBy === 'popular') {
      result = result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price-low') {
      result = result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result = result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result = result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  };

  // Filter Priests
  const getFilteredPriests = () => {
    let result = [...PRIESTS];

    if (priestLocation !== 'all') {
      result = result.filter(p => p.location.toLowerCase().includes(priestLocation.toLowerCase()));
    }

    if (priestSpecialty !== 'all') {
      result = result.filter(p => p.specialties.includes(priestSpecialty));
    }

    if (priestLanguage !== 'all') {
      result = result.filter(p => p.languages.includes(priestLanguage));
    }

    return result;
  };

  // Get dynamic category icons
  const getCategoryIcon = (catId: string) => {
    switch (catId) {
      case 'packages': return <Sparkles className="h-5 w-5 text-amber-600" />;
      case 'utensils': return <Flame className="h-5 w-5 text-amber-600" />;
      case 'deities-decor': return <Layers className="h-5 w-5 text-amber-600" />;
      case 'offerings': return <Gift className="h-5 w-5 text-amber-600" />;
      case 'aromatic': return <Wind className="h-5 w-5 text-amber-600" />;
      case 'cosmetic': return <Heart className="h-5 w-5 text-amber-600" />;
      case 'accessories': return <Compass className="h-5 w-5 text-amber-600" />;
      default: return <ShoppingBag className="h-5 w-5 text-amber-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-amber-950 flex flex-col font-sans" id="app-root">
      
      {/* Dynamic Header */}
      <Header
        language={language}
        setLanguage={setLanguage}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Core View Switches */}
      <main className="flex-1">
        
        {/* TAB 1: HOME PAGE */}
        {activeTab === 'home' && (
          <div className="pb-16 space-y-12 sm:space-y-16" id="home-view">
            
            {/* LARGE BENTO GRID CONTAINER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                
                {/* 1. HERO BENTO CELL (col-span-8) */}
                <div className="md:col-span-8 bg-white border border-orange-100 rounded-3xl p-6 sm:p-10 flex flex-col justify-center relative overflow-hidden shadow-xs hover:border-orange-200 hover:shadow-md transition-all duration-300 min-h-[380px]">
                  <div className="absolute right-0 bottom-0 pointer-events-none opacity-[0.03] scale-150 transform translate-x-1/4 translate-y-1/4">
                    <Flame className="h-96 w-96 text-orange-600" />
                  </div>
                  <div className="space-y-6 relative z-10">
                    <span className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-semibold rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 border border-orange-100">
                      <Flame className="h-4 w-4 text-orange-600 animate-bounce" />
                      ॥ प्राचीन शुद्धता र पूर्ण विश्वास ॥
                    </span>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight text-gray-900 leading-tight">
                      {t.tagline}
                    </h1>
                    <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed max-w-xl">
                      {t.subtagline}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                      <button
                        onClick={() => { setActiveTab('shop'); setCategoryFilter('all'); }}
                        className="w-full sm:w-auto px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md cursor-pointer select-none"
                      >
                        {t.btnShopNow}
                      </button>
                      <button
                        onClick={() => setActiveTab('priests')}
                        className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-orange-50 text-gray-800 border border-orange-200 font-bold rounded-xl text-xs sm:text-sm transition-all shadow-xs cursor-pointer select-none"
                      >
                        {t.btnBookPriest}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. CALENDAR PANCHANGA BENTO CELL (col-span-4) */}
                <div className="md:col-span-4 h-full">
                  <HinduCalendar 
                    language={language} 
                    isWidget={true} 
                    onEventClick={(evt) => setActiveTab('calendar')}
                  />
                </div>

                {/* 3. PRIEST SPOTLIGHT DEEP CELL (col-span-4) */}
                <div className="md:col-span-4 bg-gray-950 text-white rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden h-full min-h-[440px] border border-orange-950/25 shadow-md hover:shadow-lg transition-all duration-350">
                  <div className="absolute inset-0 opacity-15">
                    <img 
                      src="https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=600" 
                      alt="Pandit Backdrop" 
                      className="w-full h-full object-cover filter saturate-50 blur-xs"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute -right-16 -top-16 opacity-5 pointer-events-none">
                    <Flower className="h-64 w-64 text-orange-200" />
                  </div>
                  
                  <div className="relative z-10 space-y-4">
                    <span className="px-2.5 py-1 bg-orange-500/20 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest rounded-full border border-orange-500/30 inline-block">
                      Pandit Spotlight
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-serif font-extrabold text-lg sm:text-xl text-orange-300">
                        Pandit Ram Prasad Sharma
                      </h3>
                      <p className="text-[11px] text-gray-400 font-mono">Verified Gold-Medalist Shastri</p>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {language === 'en' 
                        ? '30+ years practicing Rigveda and Yajurveda Griha Shanti rituals. Highly vetted in Kathmandu valley.'
                        : 'ऋग्वेद र यजुर्वेद गृह शान्ति अनुष्ठानमा ३० वर्ष भन्दा बढीको अनुभव। काठमाडौं उपत्यकामा अत्यन्त श्रद्धा गरिएका पण्डित।'
                      }
                    </p>
                    
                    <div className="border-t border-orange-900/40 pt-3 space-y-2">
                      <div className="flex justify-between text-xs text-gray-300">
                        <span>Experience (अनुभव):</span>
                        <span className="font-bold text-orange-300">30+ Years</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-300">
                        <span>Expertise (विशेषज्ञता):</span>
                        <span className="font-bold text-orange-300">Vastu, Satyanarayan, Vivah</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 pt-4 flex flex-col gap-2">
                    <button
                      onClick={() => setActiveTab('priests')}
                      className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl transition-all text-center cursor-pointer shadow-md"
                    >
                      {t.btnBookPriest}
                    </button>
                    <p className="text-[9px] text-center text-gray-400 italic">॥ कल्याणं भवतु ॥</p>
                  </div>
                </div>

                {/* 4. FEATURED PACKAGES BENTO CELL (col-span-8) */}
                <div className="md:col-span-8 bg-white border border-orange-100 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-end border-b border-orange-50 pb-3">
                    <div className="space-y-1">
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900">{t.secFeaturedPackages}</h2>
                      <p className="text-xs text-gray-550">{t.secFeaturedPackagesSub}</p>
                    </div>
                    <button 
                      onClick={() => { setCategoryFilter('packages'); setActiveTab('shop'); }}
                      className="text-orange-600 hover:text-orange-700 text-xs font-bold shrink-0 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>View All</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRODUCTS.filter(p => p.isPackage).slice(0, 2).map((prod) => (
                      <ProductCard 
                        key={prod.id}
                        product={prod}
                        language={language}
                        onViewDetail={setSelectedProduct}
                        onAddToCart={handleAddToCart}
                        cartQuantity={cart.find((i) => i.product.id === prod.id)?.quantity || 0}
                        isFavorite={favoriteProducts.includes(prod.id)}
                        onToggleFavorite={handleToggleProductFavorite}
                      />
                    ))}
                  </div>
                </div>

                {/* 5. AROMATICS BENTO CELL FACT (col-span-4) */}
                <div className="md:col-span-4 bg-orange-650 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-lg shadow-orange-100 min-h-[300px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-orange-800"></div>
                  <div className="absolute right-0 bottom-0 pointer-events-none opacity-10 transform translate-x-1/4 translate-y-1/4 scale-150">
                    <Flame className="h-48 w-48 text-white" />
                  </div>

                  <div className="space-y-4 relative z-10">
                    <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-orange-200">Sacred Wisdom</span>
                    <h4 className="font-serif font-extrabold text-lg sm:text-xl text-amber-100">Bhimseni Camphor Purity</h4>
                    <p className="text-xs text-orange-100 leading-relaxed">
                      {language === 'en'
                        ? 'Pure Bhimseni Kapoor burns completely without leaving ash or smoke, purifying the air grid and invoking serene meditative vibes.'
                        : 'शुद्ध भीमसेनी कपुर विना खरानी पूर्ण रूपमा बल्दछ, जसले हावा शुद्ध गर्दछ र ध्यानको लागि शान्त उर्जा प्रवाह गर्दछ।'}
                    </p>
                  </div>

                  <div className="pt-6 relative z-10">
                    <button
                      onClick={() => { setCategoryFilter('aromatic'); setActiveTab('shop'); }}
                      className="text-xs font-bold text-white bg-orange-750 hover:bg-orange-700 px-4 py-2 rounded-xl transition-all border border-orange-400/40 cursor-pointer w-full text-center"
                    >
                      Browse Pure Aromatics
                    </button>
                  </div>
                </div>

                {/* 6. BLOG POST BENTO AD (col-span-4) */}
                <div className="md:col-span-4 bg-white border border-orange-100 rounded-3xl p-6 flex flex-col justify-between shadow-xs hover:border-orange-200 hover:shadow-md transition-all min-h-[300px]">
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-orange-600 block">Culture & Literature</span>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base leading-snug">{BLOGS[0].title}</h4>
                    <p className="text-xs text-gray-550 line-clamp-3">
                      {language === 'en' ? BLOGS[0].excerpt : BLOGS[0].excerptNp}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedBlogPost(BLOGS[0])}
                    className="mt-4 text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t.btnReadMore}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* 7. QUICK FAQ BOOKLET INTRO (col-span-4) */}
                <div className="md:col-span-4 bg-[#fffaf3] border border-orange-100 rounded-3xl p-6 flex flex-col justify-between shadow-xs hover:border-orange-200 transition-all min-h-[300px]">
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-orange-700 block">Vedic Muhurata</span>
                    <h4 className="font-serif font-extrabold text-sm sm:text-base text-gray-900">
                      {language === 'en' ? 'Confused about Tithi/Muhurata?' : 'तिथि/साइत सम्बन्धी दुविधा छ?'}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {language === 'en'
                        ? 'Get free professional advice from our senior Panditas to calculate names or auspicious dates.'
                        : 'आफ्नो नाम वा राशी अनुसार गृह प्रवेश, विवाह वा व्रतबन्धको अनुकूल साइत निकाल्न पण्डितसँग सल्लाह लिनुहोस्।'}
                    </p>
                  </div>

                  <button 
                    onClick={() => alert(language === 'en' ? 'Chat initiated with Pandit Ram Prasad (9851000000). Ask your question.' : 'पण्डित रामप्रसादसँग च्याट सुरु गरियो। आफ्नो प्रश्न सोध्नुहोस्।')}
                    className="w-full text-center py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-xs mt-4"
                  >
                    {language === 'en' ? 'Consult instant Pandit Chat' : 'पण्डितसँग सोध्नुहोस्'}
                  </button>
                </div>

              </div>
            </section>

            {/* TRUST BADGES VALUE CARDS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-white border border-orange-100 p-4 rounded-3xl text-center space-y-2 hover:border-orange-200 hover:shadow-md transition-all shadow-xs">
                  <Star className="h-6 w-6 text-orange-600 mx-auto fill-orange-50" />
                  <h3 className="font-extrabold text-xs sm:text-sm text-gray-900">{t.badgeAuthentic}</h3>
                  <p className="text-[10px] text-gray-550">{language === 'en' ? 'Direct Himalayan sourcing' : 'हिमालय क्षेत्र र प्रामाणिक स्रोत'}</p>
                </div>

                <div className="bg-white border border-orange-100 p-4 rounded-3xl text-center space-y-2 hover:border-orange-200 hover:shadow-md transition-all shadow-xs">
                  <Compass className="h-6 w-6 text-orange-600 mx-auto" />
                  <h3 className="font-extrabold text-xs sm:text-sm text-gray-900">{t.badgePriests}</h3>
                  <p className="text-[10px] text-gray-550">{language === 'en' ? 'Sanskrit experts verified' : 'शास्त्र ज्ञाता वैदिक पण्डित'}</p>
                </div>

                <div className="bg-white border border-orange-100 p-4 rounded-3xl text-center space-y-2 hover:border-orange-200 hover:shadow-md transition-all shadow-xs">
                  <Flame className="h-6 w-6 text-orange-600 mx-auto animate-pulse" />
                  <h3 className="font-extrabold text-xs sm:text-sm text-gray-900">{t.badgeSecure}</h3>
                  <p className="text-[10px] text-gray-550">{language === 'en' ? 'eSewa & Khalti protection' : 'सुरक्षित नेपाली मोबाइल बैंकिङ'}</p>
                </div>

                <div className="bg-white border border-orange-100 p-4 rounded-3xl text-center space-y-2 hover:border-orange-200 hover:shadow-md transition-all shadow-xs">
                  <Sparkles className="h-6 w-6 text-orange-600 mx-auto" />
                  <h3 className="font-extrabold text-xs sm:text-sm text-gray-900">{t.badgeDelivery}</h3>
                  <p className="text-[10px] text-gray-550">{language === 'en' ? 'Next-day courier services' : 'भोलिपल्टै छिटो डेलिभरी'}</p>
                </div>
              </div>
            </section>

            {/* EXP POPULAR CATEGORIES */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pb-4">
              <div className="text-center md:text-left space-y-1">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900">{t.secPopularCategories}</h2>
                <div className="w-16 h-1 bg-orange-500 rounded-md mx-auto md:mx-0"></div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
                {CATEGORIES.map((cat) => (
                  <div 
                    key={cat.id}
                    onClick={() => {
                      setCategoryFilter(cat.id);
                      setActiveTab('shop');
                    }}
                    className={`border border-orange-100 rounded-3xl p-4 text-center cursor-pointer hover:border-orange-300 hover:shadow-xs transition-all flex flex-col items-center justify-center space-y-3 h-28 ${
                      categoryFilter === cat.id ? 'bg-orange-50 border-orange-300 shadow-orange-100 shadow-sm' : 'bg-white'
                    }`}
                  >
                    <div className="p-2 bg-orange-50 rounded-2xl text-orange-600 col-auto">
                      {getCategoryIcon(cat.id)}
                    </div>
                    <span className="block text-xs font-bold text-gray-800 truncate w-full">
                      {language === 'en' ? cat.label : cat.labelNp}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* AUSPICIOUS FLASH SAVER DEALS BANNER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
              <div className="bg-gradient-to-r from-red-700 via-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg shadow-orange-100">
                <div className="absolute right-0 top-0 opacity-15 pointer-events-none transform translate-y-1/4 translate-x-1/8">
                  <span className="text-[12rem] font-serif select-none leading-none font-bold">ॐ</span>
                </div>
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
                  <div className="space-y-3 text-center lg:text-left">
                    <span className="inline-block bg-yellow-400 text-[#5c1303] text-[9px] font-mono font-extrabold uppercase px-3 py-1 rounded-full tracking-wider animate-pulse">
                      ★ Dashain & Puja Muhurata Special Deal ★
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-tight">
                      {language === 'en' ? 'Get 10% Extra Discount on All Puja Kits' : 'सबै पूजा सामग्री र सेटहरूमा विशेष १०% छुट'}
                    </h2>
                    <p className="text-xs sm:text-sm text-white/90 max-w-xl">
                      {language === 'en'
                        ? 'Unlock scripture-approved purity with high-grade copper plate sets, natural incense, and premium sandalwood oil. Fast, chokho packaging delivered to you.'
                        : 'कञ्चन तामाको भाँडा सेट, शुद्ध भीमसेनी कपुर र प्रिमियम रक्तचन्दन तेलको खरिदमा विशेष आकर्षक अफरको लाभ उठाउनुहोस्।'}
                    </p>
                  </div>
                  
                  {/* Coupon Copier & Quick Countdown */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/20 flex flex-col items-center shrink-0 w-full lg:w-fit space-y-3">
                    <div className="flex items-center space-x-2 text-xs text-amber-100 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
                      <span>{language === 'en' ? 'Auspicious hours ending in' : 'शुभ साइत अफर समाप्त हुन बाँकी'}</span>
                      <span className="font-bold text-yellow-300">11h : 42m : 18s</span>
                    </div>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText('DIVINE10');
                        alert(language === 'en' ? 'Coupon code "DIVINE10" copied to clipboard! Paste it at checkout to get 10% off.' : 'कूपन कोड "DIVINE10" क्लिपबोर्डमा सुरक्षित गरियो! भुक्तानी गर्दा प्रयोग गर्नुहोस्।');
                      }}
                      className="w-full bg-white text-orange-700 hover:bg-orange-50 active:scale-[0.98] font-mono font-bold text-sm px-5 py-2.5 rounded-xl shadow-xs transition-all flex items-center justify-center space-x-2 group shrink-0 cursor-pointer text-center"
                    >
                      <span className="font-bold">CODE:</span>
                      <span className="bg-orange-100 text-orange-850 text-xs px-2 py-0.5 rounded-md uppercase font-bold">DIVINE10</span>
                      <span className="text-[10px] font-sans font-normal text-orange-600 group-hover:underline pl-1">(Click to copy)</span>
                    </button>
                    <span className="text-[9px] text-amber-100 font-bold italic">★ Sourced Directly from Janakpur-Himalaya Grid ★</span>
                  </div>
                </div>
              </div>
            </section>

            {/* FAVORITE ITEMS & DEVOTEES WATCHLIST GRID */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pb-4">
              <div className="border-t border-orange-100 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500 fill-red-500 animate-pulse" />
                    <span>{language === 'en' ? 'My Devotional Cart & Favorites' : 'मेरो मनपर्ने पूजा सामग्री र पण्डित'}</span>
                  </h2>
                  <p className="text-xs text-gray-550">
                    {language === 'en' ? 'Quick access to your bookmarked sacred items, custom kits, and certified Vedic gurus.' : 'तपाईंले मनपराउनु भएका र बुकमार्क गर्नुभएका सामानहरू तथा वैदिक गुरुहरूको सूची।'}
                  </p>
                </div>
                
                {favoriteProducts.length > 0 || favoritePriests.length > 0 ? (
                  <button
                    onClick={() => {
                      setFavoriteProducts([]);
                      setFavoritePriests([]);
                    }}
                    className="text-xs text-amber-700 hover:text-red-650 font-bold underline cursor-pointer"
                  >
                    {language === 'en' ? 'Clear All Bookmarks' : 'सबै मनपर्ने सूची खाली गर्नुहोस्'}
                  </button>
                ) : null}
              </div>

              {favoriteProducts.length === 0 && favoritePriests.length === 0 ? (
                <div className="bg-amber-50/45 border border-amber-250/20 rounded-3xl p-8 text-center max-w-xl mx-auto space-y-3 shadow-xs">
                  <div className="bg-white/95 p-3 rounded-full w-fit mx-auto text-amber-400 border border-amber-250/50 shadow-xs">
                    <Heart className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">
                      {language === 'en' ? 'Your sacred watchlist is empty' : 'मनपर्ने सूची खाली छ'}
                    </h3>
                    <p className="text-xs text-gray-550 max-w-xs mx-auto leading-relaxed mt-1">
                      {language === 'en'
                        ? 'Tap the Heart (♥) button on any puja product card or vetting scholar profile to easily organize files and book later.'
                        : 'कुनै पनि सामान वा पण्डित प्रोफाइल कार्डको दायाँ रहेको मुटु (♥) चिन्ह थिचि मनपर्ने पवित्र मन्त्र सेट सूचीमा सुरक्षित गर्नुहोस्।'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Favorited Products Row */}
                  {favoriteProducts.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs tracking-widest font-mono font-bold uppercase text-orange-700 font-semibold">
                        🛍️ Bookmarked Items ({favoriteProducts.length})
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {PRODUCTS.filter(p => favoriteProducts.includes(p.id)).map((item) => (
                          <ProductCard 
                            key={item.id}
                            product={item}
                            language={language}
                            onViewDetail={setSelectedProduct}
                            onAddToCart={handleAddToCart}
                            cartQuantity={cart.find((i) => i.product.id === item.id)?.quantity || 0}
                            isFavorite={true}
                            onToggleFavorite={handleToggleProductFavorite}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Favorited Priests Row */}
                  {favoritePriests.length > 0 && (
                    <div className="space-y-3 border-t border-orange-100/60 pt-4">
                      <h3 className="text-xs tracking-widest font-mono font-bold uppercase text-orange-700 font-semibold">
                        🎓 Bookmarked Vedic Scholars ({favoritePriests.length})
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {PRIESTS.filter(p => favoritePriests.includes(p.id)).map((priest) => (
                          <PriestCard 
                            key={priest.id}
                            priest={priest}
                            language={language}
                            onBook={setSelectedPriest}
                            isFavorite={true}
                            onToggleFavorite={handleTogglePriestFavorite}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* TRENDING FAST-MOVING BEST SELLERS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pb-4">
              <div className="flex justify-between items-end border-b border-orange-100 pb-3">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-orange-600" />
                    <span>{language === 'en' ? 'Sacred Best-Sellers' : 'द्रुत माग भएका दियो र आरती सामग्री'}</span>
                  </h2>
                  <p className="text-xs text-gray-550">
                    {language === 'en' ? 'Authentic items currently trending among Nepalese households this festive week.' : 'यस हप्ता नेपाली भक्तजनहरू माझ सबैभन्दा बढी लोकप्रियता पाएका पूजा सामग्रीहरू।'}
                  </p>
                </div>
                <button
                  onClick={() => { setCategoryFilter('all'); setActiveTab('shop'); }}
                  className="text-orange-600 hover:text-orange-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>{language === 'en' ? 'Explore Shop' : 'पसलमा जानुहोस्'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {PRODUCTS.filter(p => !p.isPackage).slice(0, 4).map((prod) => (
                  <ProductCard 
                     key={prod.id}
                     product={prod}
                     language={language}
                     onViewDetail={setSelectedProduct}
                     onAddToCart={handleAddToCart}
                     cartQuantity={cart.find((i) => i.product.id === prod.id)?.quantity || 0}
                     isFavorite={favoriteProducts.includes(prod.id)}
                     onToggleFavorite={handleToggleProductFavorite}
                  />
                ))}
              </div>
            </section>

          </div>
        )}

        {/* TAB 2: SHOP SERVICES */}
        {activeTab === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="shop-view">
            
            {/* Page Header banner */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-amber-200 pb-4 gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-sans font-bold text-amber-950">
                  {language === 'en' ? 'Sacred Product Bazaar' : 'भगवान पूजा सामग्री बजार'}
                </h1>
                <p className="text-xs text-amber-800/80">
                  Browse organic items, high metal utensils, beautiful idols and custom assembly kits.
                </p>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                {/* Sorting options */}
                <div className="flex items-center space-x-1 border border-amber-200 rounded-xl px-3 py-1.5 bg-white text-xs text-amber-950">
                  <span>{t.btnSortBy}:</span>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="font-semibold bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="popular">{t.sortPopular}</option>
                    <option value="price-low">{t.sortPriceLow}</option>
                    <option value="price-high">{t.sortPriceHigh}</option>
                    <option value="rating">{t.sortRating}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Primary Category Pill Filters */}
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border cursor-pointer transition-all ${
                    categoryFilter === cat.id
                      ? 'bg-amber-600 border-amber-600 text-white shadow-sm'
                      : 'bg-white border-amber-200 hover:bg-amber-50 text-amber-950'
                  }`}
                >
                  {language === 'en' ? cat.label : cat.labelNp}
                </button>
              ))}
            </div>

            {/* Products catalog list */}
            {getFilteredProducts().length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="p-4 bg-amber-100 rounded-full w-fit mx-auto text-amber-700/80">
                  <ShoppingBag className="h-12 w-12 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-amber-950 text-base">No items found</h3>
                  <p className="text-xs text-amber-750/70">Widen your search or clear filters to see other products.</p>
                </div>
                <button
                  onClick={() => { setCategoryFilter('all'); setSearchQuery(''); }}
                  className="px-5 py-2.5 bg-amber-600 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {getFilteredProducts().map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    language={language}
                    onViewDetail={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                    cartQuantity={cart.find((i) => i.product.id === prod.id)?.quantity || 0}
                    isFavorite={favoriteProducts.includes(prod.id)}
                    onToggleFavorite={handleToggleProductFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PRIEST BOOKING */}
        {activeTab === 'priests' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="priests-view">
            
            {/* Title */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-sans font-bold text-amber-950">
                {t.navPriest}
              </h1>
              <p className="text-xs text-amber-800/85">
                Vetted Gurus and Shastris available for Satyanarayan, Weddings, Nwaran and Griha Pravesh.
              </p>
            </div>

            {/* Interactive filters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white border border-amber-200/50 p-4 sm:p-5 rounded-2xl">
              {/* Location Select filter */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-amber-800 uppercase font-mono">{t.priestFilterLoc}</label>
                <select
                  value={priestLocation}
                  onChange={(e) => setPriestLocation(e.target.value)}
                  className="w-full border border-amber-200 bg-[#fffdfa] rounded-xl px-3 py-2 text-xs sm:text-sm text-amber-950 cursor-pointer focus:outline-none"
                >
                  <option value="all">{t.priestPlaceholderLoc}</option>
                  <option value="Kathmandu">Kathmandu (काठमाडौं)</option>
                  <option value="Lalitpur">Lalitpur (ललितपुर)</option>
                  <option value="Bhaktapur">Bhaktapur (भक्तपुर)</option>
                  <option value="Pokhara">Pokhara (पोखरा)</option>
                </select>
              </div>

              {/* Specialty selection */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-amber-800 uppercase font-mono">{t.priestFilterSpecial}</label>
                <select
                  value={priestSpecialty}
                  onChange={(e) => setPriestSpecialty(e.target.value)}
                  className="w-full border border-amber-200 bg-[#fffdfa] rounded-xl px-3 py-2 text-xs sm:text-sm text-amber-950 cursor-pointer focus:outline-none"
                >
                  <option value="all">{t.priestPlaceholderSpec}</option>
                  <option value="Satyanarayan Puja">Satyanarayan Vrata</option>
                  <option value="Griha Pravesh">Griha Pravesh (Housewarming)</option>
                  <option value="Lakshmi Puja">Lakshmi & Wealth Puja</option>
                  <option value="Wedding Puja">Vedic Wedding Sequences</option>
                  <option value="Bratabandha Puja">Bratabandha Upanayana</option>
                </select>
              </div>

              {/* Languages selection */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-amber-800 uppercase font-mono">{t.priestFilterLang}</label>
                <select
                  value={priestLanguage}
                  onChange={(e) => setPriestLanguage(e.target.value)}
                  className="w-full border border-amber-200 bg-[#fffdfa] rounded-xl px-3 py-2 text-xs sm:text-sm text-amber-950 cursor-pointer focus:outline-none"
                >
                  <option value="all">{t.priestPlaceholderLang}</option>
                  <option value="Nepali">Nepali</option>
                  <option value="Sanskrit">Sanskrit</option>
                  <option value="Hindi">Hindi</option>
                  <option value="English">English</option>
                  <option value="Newari">Newari / Nepalbhasha</option>
                </select>
              </div>
            </div>

            {/* Priests list map results */}
            {getFilteredPriests().length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="p-3 bg-amber-100 rounded-full w-fit mx-auto text-amber-700">
                  <MapPin className="h-10 w-10 animate-ping" />
                </div>
                <h3 className="font-bold text-amber-950">No Panditas matching criteria</h3>
                <p className="text-xs text-amber-700/80">Try resetting location or specialty criteria to see senior available priests.</p>
                <button
                  onClick={() => { setPriestLocation('all'); setPriestSpecialty('all'); setPriestLanguage('all'); }}
                  className="px-4 py-2 bg-amber-600 text-white font-semibold text-xs sm:text-sm rounded-xl"
                >
                  Reset Priest Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {getFilteredPriests().map((priest) => (
                  <PriestCard
                    key={priest.id}
                    priest={priest}
                    language={language}
                    onBook={setSelectedPriest}
                    isFavorite={favoritePriests.includes(priest.id)}
                    onToggleFavorite={handleTogglePriestFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SANSKRITI BLOGS */}
        {activeTab === 'blog' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="blog-view">
            
            {/* Title */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-sans font-bold text-amber-950 uppercase tracking-tight">
                {t.secLatestBlog}
              </h1>
              <p className="text-xs text-amber-800/85">
                Understand the mythological contexts, scientific reasons, and step-by-step arrangements of Hindu offerings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {BLOGS.map((post) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  language={language}
                  onRead={setSelectedBlogPost}
                />
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: HINDU CALENDAR PAGE */}
        {activeTab === 'calendar' && (
          <HinduCalendar language={language} isWidget={false} />
        )}

        {/* TAB 6: MOCK SECURE CHECKOUT PAGE */}
        {activeTab === 'checkout' && (
          <CheckoutFlow
            cart={cart}
            language={language}
            onOrderSuccess={handleClearCart}
            onClose={() => setActiveTab('shop')}
            cartTotal={totalWithShipping}
          />
        )}

      </main>

      {/* FOOTER BAR */}
      <Footer language={language} setActiveTab={setActiveTab} />

      {/* Cart Summary Drawer Modal */}
      {isCartOpen && (
        <CartSummary
          cart={cart}
          language={language}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClose={() => setIsCartOpen(false)}
          onCheckout={() => {
            setIsCartOpen(false);
            setActiveTab('checkout');
          }}
        />
      )}

      {/* Product Information Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          language={language}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p, qty) => {
            handleAddToCart(p, qty);
          }}
          cartQuantity={cart.find((i) => i.product.id === selectedProduct.id)?.quantity || 0}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}

      {/* Priest Scheduler Booking Form Modal Drawer */}
      {selectedPriest && (
        <PriestBookingModal
          priest={selectedPriest}
          language={language}
          onClose={() => setSelectedPriest(null)}
          onConfirmBooking={(booking) => {
            setSelectedPriest(null);
          }}
          onAddProductToCart={(prod, qty) => {
            handleAddToCart(prod, qty);
          }}
        />
      )}

      {/* Cultural Wisdom Blog Article Reader Modal */}
      {selectedBlogPost && (
        <BlogReaderModal
          post={selectedBlogPost}
          language={language}
          onClose={() => setSelectedBlogPost(null)}
        />
      )}

      {/* Mobile Sticky Responsive Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-amber-50/95 backdrop-blur-md border-t border-amber-200/50 py-2.5 px-4 flex justify-around items-center z-40 shadow-lg">
        <button 
          onClick={() => { setActiveTab('home'); setSearchQuery(''); }}
          className={`flex flex-col items-center cursor-pointer transition-colors ${
            activeTab === 'home' ? 'text-red-700' : 'text-amber-900/70'
          }`}
        >
          <Compass className="h-4.5 w-4.5" />
          <span className="text-[10px] font-bold mt-0.5">{language === 'en' ? 'Home' : 'गृह पृष्ठ'}</span>
        </button>

        <button 
          onClick={() => { setActiveTab('shop'); }}
          className={`flex flex-col items-center cursor-pointer transition-colors ${
            activeTab === 'shop' ? 'text-red-700' : 'text-amber-900/70'
          }`}
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          <span className="text-[10px] font-bold mt-0.5">{language === 'en' ? 'Shop' : 'पसल'}</span>
        </button>

        <button 
          onClick={() => { setActiveTab('priests'); }}
          className={`flex flex-col items-center cursor-pointer transition-colors ${
            activeTab === 'priests' ? 'text-red-700' : 'text-amber-900/70'
          }`}
        >
          <Star className="h-4.5 w-4.5" />
          <span className="text-[10px] font-bold mt-0.5">{language === 'en' ? 'Priests' : 'पण्डित'}</span>
        </button>

        <button 
          onClick={() => { setActiveTab('calendar'); }}
          className={`flex flex-col items-center cursor-pointer transition-colors ${
            activeTab === 'calendar' ? 'text-red-700' : 'text-amber-900/70'
          }`}
        >
          <Calendar className="h-4.5 w-4.5" />
          <span className="text-[10px] font-bold mt-0.5">{language === 'en' ? 'Panchang' : 'पात्रो'}</span>
        </button>
      </div>

    </div>
  );
}
