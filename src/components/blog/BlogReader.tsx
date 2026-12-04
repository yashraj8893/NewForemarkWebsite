import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, ArrowUpRight, ArrowLeft, Share2, Check } from 'lucide-react';
import type { BlogPost } from '../../data/blogPosts';
import { BlogCover } from './BlogCover';
import { EditorialArtwork } from './EditorialArtwork';
import { Link } from 'react-router-dom';
import { useLenis } from '../SmoothScroll';

interface BlogReaderProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

export const BlogReader: React.FC<BlogReaderProps> = ({ post, isOpen, onClose }) => {
  const { lenis } = useLenis();
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);

  // Lock body scroll, pause Lenis smooth scroll, and add Escape key listener
  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        lenis?.start();
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      lenis?.start();
      document.body.style.overflow = '';
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(0)';
      setCopied(false);
      setShareUrl('');
    }
  }, [isOpen, onClose, lenis]);

  // Track scroll position inside the modal for reading progress bar
  const handleScroll = () => {
    if (!contentRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
    const total = scrollHeight - clientHeight;
    if (total > 0) {
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / total))})`;
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShareUrl(url);
    }
  };

  if (!post) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Deep Ambient Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          {/* Full-screen article reader */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1]
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full max-w-none max-h-none bg-white text-[#1a1816] rounded-none shadow-none border-0 flex flex-col overflow-hidden z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-article-title"
          >
            {/* Live Reading Progress Indicator Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#f0ebe5] z-30">
              <div
                ref={progressRef}
                className="h-full w-full origin-left bg-portfolio-gold"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            {/* Frosted Glass Sticky HUD Controls */}
            <div className="sticky top-0 left-0 right-0 z-20 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#e5e0da]">
              <div className="blog-content-shell mx-auto w-full max-w-[1320px] flex items-center justify-between">
                {/* Left: Back Button */}
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faf8f5] border border-[#e5e0da] text-[#121110] text-[11px] font-bold uppercase tracking-wider hover:bg-portfolio-gold hover:text-white transition-all shadow-xs group cursor-pointer"
                >
                  <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
                  <span>Back</span>
                </button>

                {/* Center: Live Post Breadcrumb / Category */}
                <div className="hidden sm:flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#5c544d]">
                  <span className="w-1.5 h-1.5 rounded-full bg-portfolio-gold" />
                  <span className="text-[#121110]">{post.category}</span>
                  <span className="text-[#6b635b]/30">•</span>
                  <span>{post.readTime}</span>
                </div>

                {/* Right: Actions (Share + Close + ESC badge) */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleShare}
                    title="Copy link"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#faf8f5] border border-[#e5e0da] text-[#5c544d] hover:text-[#121110] text-[11px] font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check size={13} className="text-emerald-500" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 size={13} />
                        <span>Share</span>
                      </>
                    )}
                  </button>

                  {shareUrl && (
                    <input aria-label="Article link" readOnly value={shareUrl} autoFocus
                      onFocus={event => event.currentTarget.select()}
                      className="w-36 rounded border border-[#dfd6cc] px-2 py-1 text-xs" />
                  )}
                  <span className="hidden md:inline-block text-[10px] uppercase tracking-widest text-[#5c544d] bg-[#faf8f5] px-2 py-1 rounded border border-[#e5e0da]">
                    ESC
                  </span>

                  <button
                    onClick={onClose}
                    aria-label="Close reader"
                    className="w-8 h-8 rounded-full bg-[#faf8f5] border border-[#e5e0da] flex items-center justify-center text-[#121110] hover:bg-portfolio-gold hover:text-white transition-all shadow-xs cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Document Container */}
            <div
              ref={contentRef}
              data-lenis-prevent="true"
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto overflow-x-hidden focus:outline-none"
              tabIndex={0}
            >
              {/* Cover aligns with the article's responsive content gutters */}
              <div className="blog-content-shell mx-auto w-full max-w-[1320px]">
                <div className="blog-reader-visual relative w-full aspect-[21/9] sm:aspect-[24/8] md:aspect-[21/7] bg-[#1a1816] overflow-hidden flex items-center justify-center rounded-[4px]">
                  <div className="blog-original-cover"><BlogCover theme={post.coverTheme} className="h-full w-full object-cover scale-[1.02]" /></div>
                  <div className="blog-desktop-cover"><EditorialArtwork post={post} /></div>
                  <div className="blog-reader-fade absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none" />

                  {/* Floating category badge on banner */}
                  <div className="absolute bottom-4 left-4 z-10">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-portfolio-gold bg-white/95 backdrop-blur-md border border-portfolio-gold/30 px-3.5 py-1 rounded-full shadow-md">
                      {post.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Document Content */}
              <article className="blog-content-shell mx-auto w-full max-w-[1320px] py-8 sm:py-12 flex flex-col">
                {/* Article Headline */}
                <h1
                  id="modal-article-title"
                  className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#121110] mb-6 leading-tight"
                >
                  {post.title}
                </h1>

                {/* Author & Publishing Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#e5e0da] mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-portfolio-gold/15 border border-portfolio-gold/30 flex items-center justify-center text-portfolio-gold font-bold text-sm">
                      {post.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#121110]">{post.author}</div>
                      <div className="text-[11px] text-portfolio-gold uppercase tracking-wider font-semibold">Technical Dispatch</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#5c544d] font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-portfolio-gold" />
                      {post.date}
                    </span>
                    <span className="text-[#6b635b]/30">•</span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-portfolio-gold" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                {/* Pull-quote / Excerpt Lead */}
                <div className="bg-[#faf8f5] rounded-2xl p-6 sm:p-7 border-l-4 border-portfolio-gold mb-10 shadow-sm border border-[#e5e0da]">
                  <p className="text-[#121110] text-base sm:text-lg italic font-medium leading-relaxed">
                    "{post.excerpt}"
                  </p>
                </div>

                {/* Formatted Article Body */}
                <div className="max-w-[72ch] space-y-5 sm:space-y-6 text-[#4a423a] text-[15px] sm:text-[17px] leading-[1.85] font-normal text-left">
                  {post.content.map((paragraph, index) => (
                    <p key={index}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Bottom Architectural Callout Banner */}
                <div className="mt-14 pt-10 border-t border-[#e5e0da]">
                  <div className="bg-[#faf8f5] border border-portfolio-gold/35 rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-[#121110] relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                      <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
                        <path d="M0 200C100 150 200 180 300 120C400 60 500 100 600 80C700 60 800 120 1000 100" stroke="#ea7008" strokeWidth="0.8" strokeDasharray="4 4" />
                      </svg>
                    </div>

                    <div className="relative z-10 text-center sm:text-left max-w-md">
                      <span className="text-portfolio-gold font-bold mb-2 text-[10px] tracking-widest block uppercase">
                        Engineering Partner
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold tracking-tight mb-2 text-[#121110]">
                        Let's build scalable digital systems together
                      </h4>
                      <p className="text-xs sm:text-sm text-[#5c544d]">
                        Have an engineering or product design challenge? Foremark creates performant software for ambitious teams.
                      </p>
                    </div>

                    <Link
                      to="/contact"
                      onClick={onClose}
                      className="btn-primary relative z-10 inline-flex items-center gap-2 text-xs uppercase tracking-widest px-6 py-3.5 rounded-full shrink-0 shadow-lg cursor-pointer"
                    >
                      <span>Start Conversation</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>

                  {/* Bottom Footer Action */}
                  <div className="flex items-center justify-between mt-8 pt-4">
                    <button
                      onClick={onClose}
                      className="inline-flex items-center gap-2 text-[#5c544d] hover:text-portfolio-gold text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={13} /> Back to all dispatches
                    </button>

                    <button
                      onClick={() => {
                        contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[11px] text-portfolio-gold hover:underline font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Back to top ↑
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BlogReader;
