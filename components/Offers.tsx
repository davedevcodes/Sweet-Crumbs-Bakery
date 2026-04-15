"use client";
import { motion } from "framer-motion";
import { Tag, Zap, Gift } from "lucide-react";

const offers = [
  {
    icon: Zap,
    tag: "Flash Deal",
    title: "Morning Rush Special",
    desc: "Order before 9am and get 20% off any bread loaf + free coffee",
    badge: "20% OFF",
    color: "from-[#c17f3a] to-[#e8a84a]",
    end: "Weekdays only",
  },
  {
    icon: Gift,
    tag: "Bundle Deal",
    title: "Party Pack",
    desc: "Order a celebration cake + 2 dozen cupcakes and save ₦5,000",
    badge: "SAVE ₦5,000",
    color: "from-[#d4907a] to-[#f0c4b4]",
    end: "Available all week",
  },
  {
    icon: Tag,
    tag: "Seasonal",
    title: "Weekend Brunch Box",
    desc: "Croissants, sourdough, 2 pastries, and a smoothie — perfect for two",
    badge: "₦8,500",
    color: "from-[#8a9e7a] to-[#b4c4a4]",
    end: "Saturdays & Sundays",
  },
];

export default function Offers() {
  return (
    <section id="offers" className="py-24 bg-[#2c1810] overflow-hidden relative">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #fdf6ee 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[#e8a84a] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Limited Time
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#fdf6ee] mb-4">
            Special Offers
          </h2>
          <p className="text-[#9a7a60] font-cormorant text-xl italic">
            Treat yourself — and save while you're at it
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, i) => {
            const Icon = offer.icon;
            return (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ scale: 1.02 }}
                className="relative bg-[#3d2216] rounded-3xl overflow-hidden p-7 group cursor-pointer"
              >
                {/* Gradient accent top */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${offer.color}`} />

                {/* Icon */}
                <div className={`w-12 h-12 bg-gradient-to-br ${offer.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon size={20} className="text-white" />
                </div>

                {/* Tag */}
                <span className="text-[#e8a84a] text-[10px] tracking-[0.25em] uppercase font-bold mb-3 block">
                  {offer.tag}
                </span>

                <h3 className="font-display text-2xl text-[#fdf6ee] mb-3">{offer.title}</h3>
                <p className="text-[#9a7a60] text-sm leading-relaxed mb-6">{offer.desc}</p>

                <div className="flex items-center justify-between">
                  <span className={`bg-gradient-to-r ${offer.color} text-white text-xs font-bold tracking-wider px-4 py-1.5 rounded-full`}>
                    {offer.badge}
                  </span>
                  <span className="text-[#9a7a60] text-xs">{offer.end}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-[#c17f3a]/20 border border-[#c17f3a]/30 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-display text-2xl text-[#fdf6ee] mb-1">Want a custom deal?</h3>
            <p className="text-[#9a7a60] text-sm">
              Planning an event or bulk order? Chat with us for exclusive pricing.
            </p>
          </div>
          <a
            href={`https://wa.me/2348000000000?text=Hi%20Sweet%20Crumbs!%20I%20want%20to%20discuss%20a%20custom%20order%20deal.`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#25D366] hover:bg-[#1da851] text-white font-medium px-8 py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-[#25D366]/30 flex items-center gap-2"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.557 4.126 1.528 5.862L0 24l6.335-1.524A11.947 11.947 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.928 0-3.736-.509-5.3-1.398L2 22l1.434-4.589A9.962 9.962 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
