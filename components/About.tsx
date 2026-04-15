"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Heart, Wheat } from "lucide-react";

const values = [
  {
    icon: Wheat,
    title: "Premium Ingredients",
    desc: "We source the finest locally grown wheat, farm-fresh eggs, and premium Belgian chocolate.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    desc: "Every item is hand-crafted daily by our passionate bakers who treat each bake like a masterpiece.",
  },
  {
    icon: Award,
    title: "Award-Winning Recipes",
    desc: "Our recipes have been perfected over 8 years — blending traditional technique with modern creativity.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#fdf6ee] dark:bg-[#1a1008] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <Image
                src="/chef.jpg"
                alt="Baker at Sweet Crumbs Bakery crafting pastries"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c1810]/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-[#c17f3a] text-white rounded-3xl p-6 shadow-xl shadow-[#c17f3a]/30 max-w-[160px]"
            >
              <div className="font-display text-4xl font-bold leading-none">8+</div>
              <div className="text-[#fdf6ee]/80 text-xs mt-1 font-medium">Years of baking perfection</div>
            </motion.div>
            {/* Decorative element */}
            <div className="absolute -top-8 -left-8 w-48 h-48 border-2 border-[#c17f3a]/20 rounded-3xl -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#c17f3a] text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Our Story
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-[#2c1810] dark:text-[#fdf6ee] leading-tight mb-6">
              Baked with
              <br />
              <em className="text-[#c17f3a]">soul & tradition</em>
            </h2>
            <p className="text-[#5a3e2b] dark:text-[#d4b896] leading-relaxed mb-5 text-base">
              Sweet Crumbs Bakery was born in 2016 from a small kitchen in Port Harcourt, Nigeria. 
              Our founder, Adaeze, started baking cakes for family celebrations — and the joy on 
              people's faces was all the motivation she needed.
            </p>
            <p className="text-[#5a3e2b] dark:text-[#d4b896] leading-relaxed mb-10 text-base">
              Today, we're a full-scale artisan bakery serving hundreds of families across Rivers 
              State. We still bake everything by hand, still use the same original recipes, and 
              still believe that a beautiful bake can make any moment special.
            </p>

            {/* Values */}
            <div className="space-y-5">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-11 h-11 bg-[#f5e9d8] dark:bg-[#251508] rounded-2xl flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} className="text-[#c17f3a]" />
                    </div>
                    <div>
                      <h4 className="font-display text-[#2c1810] dark:text-[#fdf6ee] font-semibold mb-0.5">
                        {v.title}
                      </h4>
                      <p className="text-[#9a7a60] dark:text-[#a08060] text-sm leading-relaxed">
                        {v.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
