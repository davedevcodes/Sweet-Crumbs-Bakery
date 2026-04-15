"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

const images = [
  { src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=80", alt: "Elegant chocolate drip cake" },
  { src: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=700&q=80", alt: "Assorted macarons" },
  { src: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=700&q=80", alt: "Fresh croissants on display" },
  { src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=700&q=80", alt: "Colorful cupcake selection" },
  { src: "https://images.unsplash.com/photo-1607478900766-efe13248b125?w=700&q=80", alt: "Artisan sourdough loaves" },
  { src: "https://images.unsplash.com/photo-1568051243858-533a607809a5?w=700&q=80", alt: "Wedding cake creation" },
  { src: "/img3.jpg", alt: "Delicate pastry plating" },
  { src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=700&q=80", alt: "Victoria sponge slice" },
  { src: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700&q=80", alt: "Fruit tart display" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-[#fdf6ee] dark:bg-[#1a1008]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[#c17f3a] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Our Work
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#2c1810] dark:text-[#fdf6ee] mb-4">
            Gallery
          </h2>
          <p className="text-[#9a7a60] font-cormorant text-xl italic">
            A glimpse into the magic we create every day
          </p>
        </motion.div>

        {/* Masonry-ish grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                i === 0 ? "row-span-2" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "4/5" : "4/3" }}
              onClick={() => setLightbox(i)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-[#2c1810]/0 group-hover:bg-[#2c1810]/40 transition-all duration-300 flex items-center justify-center">
                <ZoomIn
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100 transform duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full max-h-[90vh] rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[80vh]">
                <Image
                  src={images[lightbox].src}
                  alt={images[lightbox].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-0 right-0 text-center text-white/60 text-sm">
                {images[lightbox].alt}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
