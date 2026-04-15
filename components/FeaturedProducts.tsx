"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";

const products = [
  {
    name: "Victoria Sponge Cake",
    desc: "Light, airy layers filled with fresh cream and seasonal jam",
    price: "₦12,500",
    rating: 4.9,
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80",
  },
  {
    name: "Artisan Sourdough",
    desc: "72-hour fermented, stone-baked with a perfectly crisp crust",
    price: "₦4,200",
    rating: 4.8,
    tag: "Fan Favourite",
    img: "/img1.jpg",
  },
  {
    name: "Rose Choux Pastries",
    desc: "Delicate choux filled with rosewater cream and gold glaze",
    price: "₦2,800",
    rating: 5.0,
    tag: "New",
    img: "/img2.jpg",
  },
  {
    name: "Velvet Cupcake Box",
    desc: "Half-dozen red velvet cupcakes with cream cheese frosting",
    price: "₦8,500",
    rating: 4.9,
    tag: "Popular",
    img: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=600&q=80",
  },
];

const tagColors: Record<string, string> = {
  Bestseller: "bg-[#c17f3a] text-white",
  "Fan Favourite": "bg-[#d4907a] text-white",
  New: "bg-[#8a9e7a] text-white",
  Popular: "bg-[#2c1810] text-[#e8c87a]",
};

export default function FeaturedProducts() {
  return (
    <section id="featured" className="py-24 bg-[#fdf6ee] dark:bg-[#1a1008]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#c17f3a] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Crowd Pleasers
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#2c1810] dark:text-[#fdf6ee] mb-4">
            Customer Favourites
          </h2>
          <p className="text-[#9a7a60] dark:text-[#a08060] max-w-md mx-auto font-cormorant text-xl italic">
            The treats our customers can't stop talking about
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group bg-white dark:bg-[#251508] rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(44,24,16,0.08)] hover:shadow-[0_12px_40px_rgba(44,24,16,0.16)] transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <span
                  className={`absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full ${tagColors[p.tag]}`}
                >
                  {p.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  <Star size={12} className="fill-[#e8a84a] text-[#e8a84a]" />
                  <span className="text-[#c17f3a] text-xs font-bold">{p.rating}</span>
                </div>
                <h3 className="font-display text-lg text-[#2c1810] dark:text-[#fdf6ee] leading-snug mb-1.5">
                  {p.name}
                </h3>
                <p className="text-[#9a7a60] dark:text-[#a08060] text-sm leading-relaxed mb-4 min-h-[2.5rem]">
                  {p.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl text-[#c17f3a] font-bold">{p.price}</span>
                  <a
                    href="#contact"
                    className="bg-[#f5e9d8] dark:bg-[#2c1810] hover:bg-[#c17f3a] text-[#c17f3a] hover:text-white text-xs font-bold tracking-wide px-4 py-2 rounded-full transition-all duration-200"
                  >
                    Order
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
