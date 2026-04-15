"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "2348000000000";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    order: "",
    pickup: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const msg = `Hello Sweet Crumbs Bakery! 🎂%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A*Order Details:* ${form.order}%0A*Pickup Date:* ${form.pickup}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (form.name && form.phone && form.order) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#f5e9d8] dark:bg-[#251508]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[#c17f3a] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Get in Touch
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#2c1810] dark:text-[#fdf6ee] mb-4">
            Place an Order
          </h2>
          <p className="text-[#9a7a60] font-cormorant text-xl italic">
            Fill the form below or reach us directly on WhatsApp
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white dark:bg-[#1a1008] rounded-3xl p-8">
              <h3 className="font-display text-2xl text-[#2c1810] dark:text-[#fdf6ee] mb-6">
                Contact Details
              </h3>
              {[
                {
                  icon: MapPin,
                  label: "Location",
                  value: "12 Baker Street, GRA Phase 3\nPort Harcourt, Rivers State",
                },
                {
                  icon: Phone,
                  label: "Phone / WhatsApp",
                  value: "+234 800 000 0000",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "hello@sweetcrumbs.ng",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-4 mb-5 last:mb-0">
                    <div className="w-10 h-10 bg-[#f5e9d8] dark:bg-[#251508] rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-[#c17f3a]" />
                    </div>
                    <div>
                      <div className="text-[#9a7a60] text-xs tracking-wide uppercase mb-0.5">
                        {item.label}
                      </div>
                      <div className="text-[#2c1810] dark:text-[#fdf6ee] text-sm whitespace-pre-line leading-relaxed">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Sweet%20Crumbs!%20I%27d%20like%20to%20place%20an%20order.`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold py-5 px-8 rounded-2xl w-full transition-colors shadow-lg shadow-[#25D366]/25 text-lg"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.557 4.126 1.528 5.862L0 24l6.335-1.524A11.947 11.947 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.928 0-3.736-.509-5.3-1.398L2 22l1.434-4.589A9.962 9.962 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Order via WhatsApp
            </motion.a>
          </motion.div>

          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white dark:bg-[#1a1008] rounded-3xl p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 bg-[#c17f3a]/20 rounded-full flex items-center justify-center mb-4">
                  <MessageCircle size={28} className="text-[#c17f3a]" />
                </div>
                <h3 className="font-display text-2xl text-[#2c1810] dark:text-[#fdf6ee] mb-2">
                  Order Received!
                </h3>
                <p className="text-[#9a7a60] mb-6">
                  We'll contact you on WhatsApp shortly to confirm your order.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", order: "", pickup: "" }); }}
                  className="text-[#c17f3a] text-sm underline"
                >
                  Place another order
                </button>
              </motion.div>
            ) : (
              <div className="space-y-5">
                <h3 className="font-display text-2xl text-[#2c1810] dark:text-[#fdf6ee] mb-6">
                  Order Form
                </h3>

                {[
                  { name: "name", label: "Your Name", placeholder: "e.g. Chidinma Okafor", type: "text" },
                  { name: "phone", label: "Phone Number", placeholder: "e.g. 08012345678", type: "tel" },
                  { name: "pickup", label: "Pickup / Delivery Date", placeholder: "e.g. Saturday 19th April", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-[#5a3e2b] dark:text-[#d4b896] text-sm font-medium mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full bg-[#f5e9d8] dark:bg-[#251508] border border-transparent focus:border-[#c17f3a] text-[#2c1810] dark:text-[#fdf6ee] placeholder-[#b8967a] rounded-xl px-4 py-3.5 text-sm outline-none transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-[#5a3e2b] dark:text-[#d4b896] text-sm font-medium mb-1.5">
                    Order Details
                  </label>
                  <textarea
                    name="order"
                    value={form.order}
                    onChange={handleChange}
                    placeholder="e.g. 1 x Victoria Sponge Cake (2-tier), 2 dozen cupcakes (mixed flavours)"
                    rows={4}
                    className="w-full bg-[#f5e9d8] dark:bg-[#251508] border border-transparent focus:border-[#c17f3a] text-[#2c1810] dark:text-[#fdf6ee] placeholder-[#b8967a] rounded-xl px-4 py-3.5 text-sm outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSubmit}
                    className="flex-1 bg-[#2c1810] hover:bg-[#4a2c1a] text-[#e8c87a] font-medium py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Submit Order
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    className="flex-1 bg-[#25D366] hover:bg-[#1da851] text-white font-medium py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                    </svg>
                    WhatsApp
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
