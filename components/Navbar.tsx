"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ShoppingBag } from "lucide-react";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Offers", href: "#offers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#fdf6ee]/95 dark:bg-[#1a1008]/95 backdrop-blur-md shadow-[0_2px_30px_rgba(44,24,16,0.12)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-[#c17f3a] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white text-base font-bold font-display">S</span>
            </div>
            <div>
              <span className="font-display text-xl font-700 text-[#2c1810] dark:text-[#fdf6ee] leading-none block">
                Sweet Crumbs
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#c17f3a] uppercase font-light block">
                Bakery
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-[#5a3e2b] dark:text-[#d4b896] hover:text-[#c17f3a] transition-colors tracking-wide"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#5a3e2b] dark:text-[#d4b896] hover:bg-[#f5e9d8] dark:hover:bg-[#251508] transition-colors"
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-[#c17f3a] hover:bg-[#a66828] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-[#c17f3a]/30 active:scale-95"
            >
              <ShoppingBag size={15} />
              Order Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#5a3e2b] dark:text-[#d4b896]"
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#2c1810] dark:text-[#fdf6ee]"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#fdf6ee] dark:bg-[#1a1008] pt-24 px-8 flex flex-col gap-6 md:hidden"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="font-display text-3xl text-[#2c1810] dark:text-[#fdf6ee] hover:text-[#c17f3a] transition-colors border-b border-[#f5e9d8] dark:border-[#251508] pb-4"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: links.length * 0.06 }}
              className="mt-4 bg-[#c17f3a] text-white text-center py-4 rounded-2xl font-medium text-lg"
            >
              Order Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
