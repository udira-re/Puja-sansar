/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Clock, Calendar, ArrowRight, X, Sparkles, BookOpen } from 'lucide-react';
import { BlogPost, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface BlogCardProps {
  post: BlogPost;
  language: Language;
  onRead: (p: BlogPost) => void;
}

export function BlogCard({ post, language, onRead }: BlogCardProps) {
  const t = TRANSLATIONS[language];

  return (
    <div 
      className="bg-white border border-amber-200/50 hover:border-amber-400 rounded-2xl overflow-hidden transition-all hover:shadow-md cursor-pointer flex flex-col justify-between group"
      onClick={() => onRead(post)}
      id={`blog-card-${post.id}`}
    >
      <div className="relative">
        <img 
          src={post.image} 
          alt={language === 'en' ? post.title : post.titleNp} 
          loading="lazy"
          className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=600";
          }}
        />
        {/* Category sticker */}
        <span className="absolute top-3 left-3 bg-[#4a2404]/90 text-amber-50 text-[10px] font-mono font-bold uppercase tracking-wider py-1 px-3 rounded-md">
          {language === 'en' ? post.category.replace('-', ' ') : post.categoryNp}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Metadata bar */}
          <div className="flex items-center space-x-4 text-[10px] text-amber-700 font-mono font-bold uppercase tracking-wide">
            <span className="flex items-center space-x-1">
              <Calendar className="h-3 w-3 inline" />
              <span>{post.date}</span>
            </span>
            <span className="text-amber-300">•</span>
            <span className="flex items-center space-x-1">
              <Clock className="h-3 w-3 inline" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h3 className="font-sans font-bold text-base sm:text-lg text-amber-950 group-hover:text-red-700 transition-colors line-clamp-2">
            {language === 'en' ? post.title : post.titleNp}
          </h3>

          <p className="text-xs text-amber-800/80 leading-relaxed line-clamp-3">
            {language === 'en' ? post.excerpt : post.excerptNp}
          </p>
        </div>

        <div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onRead(post);
            }}
            id={`read-blog-btn-${post.id}`}
            className="text-red-700 font-bold text-xs sm:text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
          >
            <span>{t.btnReadMore}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Blog Reader Overlay Dialog Modal
interface BlogReaderModalProps {
  post: BlogPost;
  language: Language;
  onClose: () => void;
}

export function BlogReaderModal({ post, language, onClose }: BlogReaderModalProps) {
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-55 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      id="blog-reader-overlay"
    >
      <div 
        className="bg-amber-50/95 max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-3xl shadow-2xl relative border border-amber-200/50 flex flex-col focus:outline-none"
        id="blog-reader-modal"
        role="dialog"
        aria-modal="true"
      >
        {/* Close icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 border border-amber-200 text-amber-950 hover:text-red-700 rounded-full cursor-pointer transition-colors"
          aria-label="Close article"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Poster image */}
        <div className="h-56 sm:h-72 w-full relative">
          <img 
            src={post.image} 
            alt={language === 'en' ? post.title : post.titleNp} 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=600";
            }}
          />
          <span className="absolute bottom-4 left-4 bg-amber-950/90 border border-amber-800 text-amber-50 text-xs font-mono font-bold uppercase tracking-wider py-1 px-3 rounded-md">
            {language === 'en' ? post.category.replace('-', ' ') : post.categoryNp}
          </span>
        </div>

        {/* Article content info */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            {/* Meta tags */}
            <div className="flex items-center space-x-4 text-xs font-mono font-bold text-amber-700 uppercase">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h2 className="text-xl sm:text-3xl font-sans font-bold text-amber-950 leading-tight">
              {language === 'en' ? post.title : post.titleNp}
            </h2>
          </div>

          <span className="block h-px bg-amber-200/50"></span>

          {/* Core scrollable content parsed */}
          <div className="text-sm sm:text-base text-amber-950 leading-relaxed font-sans space-y-4">
            <div className="italic text-amber-900/70 border-l-4 border-amber-500 pl-4 py-1 text-sm bg-amber-100/10 rounded-r-lg">
              {language === 'en' ? post.excerpt : post.excerptNp}
            </div>

            <div className="whitespace-pre-line prose max-w-none pt-2">
              {language === 'en' ? post.content : post.contentNp}
            </div>
          </div>

          <span className="block h-px bg-amber-200/50 pt-2"></span>

          {/* Action Footer */}
          <div className="flex justify-between items-center bg-white border border-amber-200 p-4 rounded-2xl">
            <div className="flex items-center space-x-2 text-xs text-amber-700 font-semibold">
              <BookOpen className="h-4 w-4" />
              <span>Vedic scriptures verified</span>
            </div>
            
            <button
              onClick={onClose}
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm py-2 px-5 rounded-xl transition-all cursor-pointer"
            >
              {language === 'en' ? 'Done Reading' : 'पढिसकें'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
