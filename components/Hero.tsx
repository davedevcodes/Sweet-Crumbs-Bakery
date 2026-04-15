"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bg-img.jpg"
          alt="Fresh baked goods from Sweet Crumbs Bakery"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2c1810]/85 via-[#2c1810]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c1810]/60 via-transparent to-transparent" />
      </div>

      {/* Decorative grain texture */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-[#e8c87a] text-xs tracking-[0.25em] uppercase px-4 py-2 rounded-full mb-6 font-medium"
          >
            <span className="w-1.5 h-1.5 bg-[#e8c87a] rounded-full animate-pulse" />
            Port Harcourt's Favourite Artisan Bakery
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-display text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-5"
          >
            Sweet
            <br />
            <em className="text-[#e8a84a] not-italic">Crumbs</em>
            <br />
            Bakery
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="font-cormorant text-xl md:text-2xl text-white/80 italic mb-10 leading-relaxed"
          >
            "Freshly baked happiness, every single day."
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group bg-[#c17f3a] hover:bg-[#e8a84a] text-white font-medium px-8 py-4 rounded-full text-base transition-all duration-300 hover:shadow-[0_8px_30px_rgba(193,127,58,0.5)] hover:-translate-y-0.5 active:scale-95"
            >
              Order Now →
            </a>
            <a
              href="#menu"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-medium px-8 py-4 rounded-full text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              View Menu
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex gap-10 mt-16 pt-10 border-t border-white/20"
          >
            {[
              { num: "500+", label: "Happy Customers" },
              { num: "50+", label: "Baked Varieties" },
              { num: "8yr", label: "Of Excellence" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl text-[#e8a84a] font-bold">{s.num}</div>
                <div className="text-white/60 text-xs tracking-wide mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#featured"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
