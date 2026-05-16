'use client';

import Image from "next/image";
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '/menu', label: 'المنيو' },
  { href: '/offers', label: 'العروض' },
  { href: '/about', label: 'عن الموقع' },
  { href: '/contact', label: 'التواصل' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { getItemCount } = useCart();

  const itemCount = getItemCount();

  return (
<nav className="fixed top-0 left-0 w-full z-50 border-b border-[#522a03]/10 bg-[#ffffff] backdrop-blur-2xl">      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Navbar */}
        <div className="grid grid-cols-3 items-center h-12">

          {/* LEFT SIDE - CART */}
          <div className="flex items-center justify-start gap-4">

            {/* Cart */}
            <Link href="/cart">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 text-[#522a03] hover:text-[#df9b25] transition-colors"
              >
                <ShoppingCart size={24} />

                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#df9b25] text-[10px] font-bold text-white shadow-lg">
                    {itemCount}
                  </span>
                )}
              </motion.button>
            </Link>
          </div>

          {/* CENTER - LOGO */}
          <div className="flex justify-center">
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <Image
                  src="https://images.deliveryhero.io/image/talabat/restaurants/logo__Ahmed_Elmetwaly638536415082171381.jpg?width=180"
                  alt="DomTella Logo"
                  width={50}
                  height={40}
                  priority
                  className="rounded-2xl object-cover shadow-xl border border-[#df9b25]/20"
                />

                <div className="absolute inset-0 rounded-2xl bg-[#df9b25]/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
              </motion.div>
            </Link>
          </div>

          {/* RIGHT SIDE - MENU */}
          <div className="flex items-center justify-end">

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={link.href}
                    className="relative text-sm font-medium text-[#522a03] transition-colors hover:text-[#df9b25] group"
                  >
                    {link.label}

                    <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#df9b25] transition-transform duration-300 group-hover:scale-x-100"></span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[#522a03] hover:text-[#df9b25] transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-[#522a03]/10"
          >
            <div className="flex flex-col gap-2 py-4">

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="mx-2 rounded-xl px-4 py-3 text-sm font-medium text-[#522a03] transition-all hover:bg-[#df9b25]/10 hover:text-[#df9b25]"
                >
                  {link.label}
                </Link>
              ))}

            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}