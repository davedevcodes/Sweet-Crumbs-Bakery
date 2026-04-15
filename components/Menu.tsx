"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cake, Coffee, Wheat, Cookie } from "lucide-react";

const categories = [
  {
    id: "cakes",
    label: "Cakes",
    icon: Cake,
    items: [
      { name: "Classic Vanilla Layer Cake", desc: "Three layers of vanilla sponge, buttercream frosting", price: "₦15,000" },
      { name: "Chocolate Ganache Cake", desc: "Rich dark chocolate, silky ganache drip finish", price: "₦18,000" },
      { name: "Lemon Drizzle Cake", desc: "Zesty lemon sponge with tangy sugar glaze", price: "₦12,500" },
      { name: "Strawberry Shortcake", desc: "Fresh strawberries, whipped cream, sponge layers", price: "₦16,000" },
      { name: "Custom Wedding Cake", desc: "Bespoke multi-tier designs, consultation required", price: "From ₦85,000" },
      { name: "Red Velvet Cake", desc: "Southern-style red velvet with cream cheese frosting", price: "₦14,500" },
    ],
  },
  {
    id: "pastries",
    label: "Pastries",
    icon: Cookie,
    items: [
      { name: "Butter Croissant", desc: "Flaky, laminated dough, pure French technique", price: "₦1,500" },
      { name: "Pain au Chocolat", desc: "Dark chocolate wrapped in buttery pastry", price: "₦1,800" },
      { name: "Almond Danish", desc: "Frangipane filling, flaked almonds, vanilla glaze", price: "₦2,200" },
      { name: "Cinnamon Roll", desc: "Soft-baked with cream cheese frosting", price: "₦2,500" },
      { name: "Éclair", desc: "Choux pastry, pastry cream, chocolate glaze", price: "₦2,000" },
      { name: "Fruit Tart", desc: "Buttery shell, custard cream, seasonal fruits", price: "₦3,500" },
    ],
  },
  {
    id: "bread",
    label: "Bread",
    icon: Wheat,
    items: [
      { name: "Classic Sourdough", desc: "72-hr fermented, stone-baked, crispy crust", price: "₦4,200" },
      { name: "Soft Sandwich Loaf", desc: "Pillowy white bread, perfect for sandwiches", price: "₦2,500" },
      { name: "Seeded Whole Wheat", desc: "Nutritious whole grain with mixed seeds", price: "₦3,000" },
      { name: "Brioche Loaf", desc: "Enriched dough, buttery and pillowy soft", price: "₦5,500" },
      { name: "Olive & Rosemary Focaccia", desc: "Dimpled Italian flatbread with herbs", price: "₦4,800" },
      { name: "Rye Loaf", desc: "Dense, hearty rye with caraway seeds", price: "₦3,800" },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    icon: Coffee,
    items: [
      { name: "Specialty Espresso", desc: "Single-origin beans, perfectly extracted", price: "₦1,200" },
      { name: "Iced Vanilla Latte", desc: "Espresso, vanilla syrup, cold milk", price: "₦2,000" },
      { name: "Matcha Latte", desc: "Ceremonial grade matcha, steamed milk", price: "₦2,500" },
      { name: "Fresh Fruit Smoothie", desc: "Seasonal fruits, no added sugar", price: "₦2,800" },
      { name: "Hibiscus Zobo", desc: "Traditional Nigerian hibiscus, spiced and chilled", price: "₦1,500" },
      { name: "Hot Chocolate", desc: "Rich dark chocolate, steamed milk, whipped cream", price: "₦2,200" },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState("cakes");
  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="menu" className="py-24 bg-[#f5e9d8] dark:bg-[#251508]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[#c17f3a] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Explore
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#2c1810] dark:text-[#fdf6ee] mb-4">
            Our Menu
          </h2>
          <p className="text-[#9a7a60] font-cormorant text-xl italic">
            Everything made fresh, every morning
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  active === cat.id
                    ? "bg-[#2c1810] text-[#e8c87a] shadow-lg shadow-[#2c1810]/20"
                    : "bg-white dark:bg-[#2c1810] text-[#5a3e2b] dark:text-[#d4b896] hover:bg-[#2c1810] hover:text-[#e8c87a]"
                }`}
              >
                <Icon size={15} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Items grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {current.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-white dark:bg-[#1a1008] rounded-2xl p-6 flex items-center justify-between gap-4 hover:shadow-md transition-shadow group"
              >
                <div className="flex-1 min-w-0">
                  <h4 className="font-display text-[#2c1810] dark:text-[#fdf6ee] text-base leading-snug mb-1 group-hover:text-[#c17f3a] transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-[#9a7a60] dark:text-[#a08060] text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-display text-[#c17f3a] font-bold text-sm whitespace-nowrap">
                    {item.price}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-[#9a7a60] text-sm italic mb-4">
            Don't see what you're looking for? We take custom orders!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-[#c17f3a] text-[#c17f3a] hover:bg-[#c17f3a] hover:text-white font-medium px-8 py-3 rounded-full transition-all duration-300"
          >
            Request Custom Order
          </a>
        </motion.div>
      </div>
    </section>
  );
}
