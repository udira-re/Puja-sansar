/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, Compass, Milestone, Flame, Sparkles, MessageSquareHeart } from 'lucide-react';
import { Language, CalendarEvent } from '../types';
import { CALENDAR_EVENTS, TRANSLATIONS } from '../data';

interface HinduCalendarProps {
  language: Language;
  onEventClick?: (event: CalendarEvent) => void;
  isWidget?: boolean;
}

export default function HinduCalendar({ language, onEventClick, isWidget = false }: HinduCalendarProps) {
  const t = TRANSLATIONS[language];
  const todayEvent = CALENDAR_EVENTS[0]; // Anchor 2026-05-28
  const upcomingEvents = CALENDAR_EVENTS.slice(1);

  if (isWidget) {
    // Rendition as Sidebar / Drawer Widget
    return (
      <div className="bg-gradient-to-br from-[#fffdfa] to-amber-50/70 border border-amber-200/80 rounded-2xl p-5 shadow-sm space-y-4" id="calendar-widget-sidebar">
        <div className="flex items-center space-x-2 text-red-700 font-sans font-bold text-sm uppercase tracking-wide border-b border-amber-200/60 pb-3">
          <Calendar className="h-5 w-5 text-amber-600 animate-pulse" />
          <span>{t.secCalendarToday}</span>
        </div>

        {/* Live Tithi box */}
        <div className="bg-white border border-amber-200/50 rounded-xl p-4 shadow-inner space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold uppercase text-amber-700/85 tracking-widest">{t.secCalendarToday}</span>
            <span className="px-1.5 py-0.5 text-[9px] bg-red-100 text-red-700 font-semibold rounded-full uppercase">Panchang</span>
          </div>
          <p className="font-sans font-bold text-base text-amber-950 leading-snug">
            {language === 'en' ? todayEvent.tithi : todayEvent.tithiNp}
          </p>
          
          <div className="grid grid-cols-2 gap-2 text-xs pt-1">
            <div className="border border-amber-100 bg-amber-50/40 p-2 rounded-lg">
              <span className="block text-[8px] font-bold text-amber-700 uppercase">{t.calNakshatra}</span>
              <span className="font-semibold text-amber-900">{language === 'en' ? todayEvent.nakshatra : todayEvent.nakshatraNp}</span>
            </div>
            <div className="border border-amber-100 bg-amber-50/40 p-2 rounded-lg">
              <span className="block text-[8px] font-bold text-amber-700 uppercase">Special</span>
              <span className="font-semibold text-red-700 truncate block">
                {language === 'en' ? todayEvent.festivals[0] : todayEvent.festivalsNp[0] || 'Auspicious'}
              </span>
            </div>
          </div>
        </div>

        {/* Auspicious Guideline indicator */}
        <div className="bg-amber-100/50 rounded-xl p-3 border border-amber-200/30 text-xs">
          <span className="font-bold text-[#5c3a0c] block mb-1">
            {language === 'en' ? 'Auspicious For:' : 'यस कार्यका लागि राम्रो:'}
          </span>
          <p className="text-[#8c520a] leading-relaxed">
            {language === 'en' ? todayEvent.goodFor : todayEvent.goodForNp}
          </p>
        </div>

        {/* Next dates block */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#73430a] block">
            {t.calUpcoming}
          </span>
          <div className="space-y-2">
            {CALENDAR_EVENTS.slice(1, 4).map((evt) => (
              <div 
                key={evt.id} 
                onClick={() => onEventClick && onEventClick(evt)}
                className="flex items-start justify-between p-2 rounded-lg hover:bg-amber-100/45 cursor-pointer border border-transparent hover:border-amber-200/40 transition-all text-xs"
              >
                <div className="space-y-0.5">
                  <span className="block font-bold text-amber-950">
                    {language === 'en' ? evt.tithi.split(' (')[0] : evt.tithiNp.split(' (')[0]}
                  </span>
                  <span className="block text-[10px] text-amber-600">
                    {evt.festivals[0] ? (language === 'en' ? evt.festivals[0] : evt.festivalsNp[0]) : (language === 'en' ? 'Auspicious Day' : 'शुभ दिन')}
                  </span>
                </div>
                <div className="bg-amber-100/50 border border-amber-200 text-[10px] font-bold text-amber-800 rounded px-1.5 py-1 text-center whitespace-nowrap">
                  {new Date(evt.date).toLocaleDateString(language === 'en' ? 'en-US' : 'ne-NP', { month: 'short', day: 'numeric' })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Large Interactive Screen View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10" id="main-calendar-page">
      {/* Title */}
      <div className="text-center space-y-3">
        <span className="px-3 py-1 bg-gradient-to-r from-red-100 to-amber-100 text-red-800 text-xs font-bold rounded-full uppercase tracking-wider border border-red-200/40 inline-flex items-center gap-1.5">
          <Flame className="h-3 w-3 text-red-600 animate-pulse" />
          PujaSansar Vedic Panchang
        </span>
        <h1 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-amber-950">
          {language === 'en' ? 'Hindu Sacred Calendar 2026' : 'नेपाली वैदिक हिन्दू संवत पात्रो २०८३'}
        </h1>
        <p className="text-sm max-w-xl mx-auto text-amber-800/80 leading-relaxed">
          {language === 'en' 
            ? 'Access highly calculated lunar Panchang timings, Ekadashi fast lists, tithis, and astrological alignments to execute your sacred ceremonies successfully.'
            : 'पारम्परिक गणना अनुसन्धानबाट प्राप्त शुद्ध तिथि, घडी, पला, एकादशी तथा पूर्णिमा व्रतहरूको पूर्ण वैदिक विवरण।'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Large Interactive Grid or List of Auspicious Dates */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-amber-200/50 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-amber-950 mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              {t.calTodaySpec}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CALENDAR_EVENTS.map((event) => (
                <div 
                  key={event.id}
                  className={`border rounded-xl p-5 transition-all cursor-pointer relative overflow-hidden ${
                    event.date === '2026-05-28'
                      ? 'bg-amber-500/10 border-amber-500 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-[#fffefc] border-amber-100 hover:bg-amber-50/40 hover:border-amber-300'
                  }`}
                >
                  {event.date === '2026-05-28' && (
                    <div className="absolute right-0 top-0 bg-red-600 text-white text-[9px] font-bold uppercase tracking-wider py-1 px-3 rounded-bl-lg">
                      {language === 'en' ? 'Today' : 'आज'}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-amber-100 pb-2">
                      <span className="text-xs font-mono font-bold text-amber-800">
                        {new Date(event.date).toLocaleDateString(language === 'en' ? 'en-US' : 'ne', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono text-amber-600 uppercase font-bold tracking-widest">{t.calTithi}</span>
                      <p className="font-sans font-bold text-amber-950">
                        {language === 'en' ? event.tithi : event.tithiNp}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                      <div>
                        <span className="block text-[9px] text-[#855319] font-bold uppercase font-mono">{t.calNakshatra}</span>
                        <span className="font-semibold text-amber-900">{language === 'en' ? event.nakshatra : event.nakshatraNp}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-[#855319] font-bold uppercase font-mono">Special Puja</span>
                        <span className="font-semibold text-red-700">
                          {event.festivals[0] ? (language === 'en' ? event.festivals[0] : event.festivalsNp[0]) : 'None'}
                        </span>
                      </div>
                    </div>

                    <div className="bg-amber-100/30 border border-amber-200/50 p-3 rounded-lg text-xs leading-relaxed text-[#73430a]">
                      <span className="font-bold block text-[#522d04] mb-0.5">{t.calAuspicious}:</span>
                      {language === 'en' ? event.goodFor : event.goodForNp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Guidelines, remedies and contact */}
        <div className="space-y-6">
          {/* Quick Hindu Almanac Guide */}
          <div className="bg-gradient-to-br from-red-900 to-[#471203] text-amber-50 rounded-2xl p-6 shadow-md border border-red-800/20 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-1/4 translate-x-1/4">
              <Flame className="h-64 w-64" />
            </div>
            
            <div className="space-y-4 relative z-10">
              <h3 className="font-sans font-bold text-lg text-amber-300 flex items-center gap-2">
                <Compass className="h-5 w-5" />
                Vastu & Auspicious Muhurata
              </h3>
              <p className="text-xs text-amber-100/80 leading-relaxed">
                {language === 'en'
                  ? 'Performing Satyanarayan, Navagraha, and Ganesh pujas during Shukla Paksha (the waxing phase of the moon) unlocks greater spiritual reception and aligns planetary grids for you.'
                  : 'हाम्रो कुण्डली विशेषज्ञहरूका अनुसार कुनै पनि नयाँ गृह प्रवेश, विवाह वा व्रतबन्ध कार्यहरू शुक्ल पक्षमा मनाउँदा सबै ग्रहहरू अनुकूल भई समृद्धि भित्रिन्छ।'}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex gap-3 text-xs">
                  <div className="bg-amber-400/25 p-2 rounded-lg h-fit text-amber-300">
                    <Milestone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-amber-300 block">Nirjala Ekadashi fasting</span>
                    <span className="text-amber-100/70 block">Drink coconut water or perform deep charity (Gau Daan) to multiply karma points.</span>
                  </div>
                </div>
                <div className="flex gap-3 text-xs">
                  <div className="bg-amber-400/25 p-2 rounded-lg h-fit text-amber-300">
                    <Milestone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-amber-300 block">Jyeshtha Purnima ritual</span>
                    <span className="text-amber-100/70 block">Book an online Narayan Havan using our Priest selection tool for home purification.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Prompt contact */}
          <div className="bg-white border border-amber-200/50 rounded-2xl p-5 text-center space-y-4">
            <div className="mx-auto bg-amber-100 p-3 rounded-full w-fit text-amber-700">
              <MessageSquareHeart className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-amber-950 text-sm">
                {language === 'en' ? 'Confused about Tithi/Muhurata?' : 'तिथि/साइत सम्बन्धी दुविधा छ?'}
              </h4>
              <p className="text-xs text-amber-800/70">
                {language === 'en'
                  ? 'Get free professional advice from our senior Panditas to calculate names or auspicious dates.'
                  : 'आफ्नो नाम वा राशी अनुसार गृह प्रवेश, विवाह वा व्रतबन्धको अनुकूल साइत निकाल्न पण्डितसँग कुराकानी गर्नुहोस्।'}
              </p>
            </div>
            <button 
              onClick={() => alert(language === 'en' ? 'Chat initiated with Pandit Ram Prasad (9851000000). Ask your question.' : 'पण्डित रामप्रसादसँग च्याट सुरु गरियो। आफ्नो प्रश्न सोध्नुहोस्।')}
              className="w-full text-center py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs rounded-lg transition-all cursor-pointer"
            >
              {language === 'en' ? 'Instant consultation' : 'पण्डितसँग सोध्नुहोस्'}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
