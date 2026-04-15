"use client";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Heart } from "lucide-react";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About Us", href: "#about" },
  { label: "Special Offers", href: "#offers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Order Now", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#2c1810] text-[#fdf6ee]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#c17f3a] flex items-center justify-center shadow-md">
                <span className="text-white text-lg font-bold font-display">S</span>
              </div>
              <div>
                <div className="font-display text-xl text-[#fdf6ee] leading-none">Sweet Crumbs</div>
                <div className="text-[10px] tracking-[0.2em] text-[#e8a84a] uppercase">Bakery</div>
              </div>
            </div>
            <p className="text-[#9a7a60] text-sm leading-relaxed mb-6">
              Artisan bakes crafted with love in the heart of Port Harcourt. Every bite tells a story.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "https://instagram.com/sweetcrumbs" },
                { icon: Facebook, href: "https://facebook.com/sweetcrumbs" },
                { icon: Twitter, href: "https://twitter.com/sweetcrumbs" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-[#3d2216] hover:bg-[#c17f3a] rounded-xl flex items-center justify-center transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-lg text-[#e8c87a] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[#9a7a60] hover:text-[#e8a84a] text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-[#e8c87a] mb-5">Contact</h4>
            <ul className="space-y-4">
              {[
                { icon: MapPin, text: "12 Baker Street, GRA Phase 3\nPort Harcourt, Rivers State" },
                { icon: Phone, text: "+234 800 000 0000" },
                { icon: Mail, text: "hello@sweetcrumbs.ng" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon size={14} className="text-[#c17f3a] mt-0.5 shrink-0" />
                  <span className="text-[#9a7a60] text-sm whitespace-pre-line">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-lg text-[#e8c87a] mb-2">Stay in the loop</h4>
            <p className="text-[#9a7a60] text-sm mb-5">
              Get first access to seasonal menus and exclusive deals.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-[#3d2216] border border-transparent focus:border-[#c17f3a] text-[#fdf6ee] placeholder-[#5a3e2b] rounded-xl px-4 py-2.5 text-sm outline-none transition-colors min-w-0"
              />
              <button className="bg-[#c17f3a] hover:bg-[#e8a84a] text-white px-4 py-2.5 rounded-xl text-sm transition-colors shrink-0">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#3d2216] pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[#5a3e2b] text-sm">
            © {new Date().getFullYear()} Sweet Crumbs Bakery. All rights reserved.
          </p>
          <p className="text-[#5a3e2b] text-sm flex items-center gap-1.5">
            Made with <Heart size={12} className="text-[#d4907a] fill-[#d4907a]" /> in Port Harcourt, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
