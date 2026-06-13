'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    
    // Add glassmorphism background when scrolled down
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 w-full z-50 transition-colors duration-300 bg-brand-dark/75 backdrop-blur-md border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between text-white/90 text-sm font-medium">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-lg tracking-tight">
            REYROCK
          </Link>
          <div className="hidden md:flex gap-6">
            <Link href="#overview" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Overview</Link>
            <Link href="#technology" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Technology</Link>
            <Link href="#noise-cancelling" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Noise Cancelling</Link>
            <Link href="#specs" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Specs</Link>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button aria-label="Search" className="opacity-80 hover:opacity-100 transition-opacity hidden md:block">
            <Search size={18} />
          </button>
          <button aria-label="Cart" className="opacity-80 hover:opacity-100 transition-opacity hidden md:block">
            <ShoppingBag size={18} />
          </button>
          <Link 
            href="#buy" 
            className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-brand-cyan/50 transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Pre-order</span>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-cyan opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
