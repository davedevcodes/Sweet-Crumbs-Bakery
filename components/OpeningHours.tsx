"use client";
import { motion } from "framer-motion";
import { Clock, CheckCircle, XCircle } from "lucide-react";

const hours = [
  { day: "Monday", time: "7:00 AM – 7:00 PM", open: true },
  { day: "Tuesday", time: "7:00 AM – 7:00 PM", open: true },
  { day: "Wednesday", time: "7:00 AM – 7:00 PM", open: true },
  { day: "Thursday", time: "7:00 AM – 7:00 PM", open: true },
  { day: "Friday", time: "7:00 AM – 8:00 PM", open: true },
  { day: "Saturday", time: "8:00 AM – 8:00 PM", open: true },
  { day: "Sunday", time: "9:00 AM – 4:00 PM", open: true },
];

function getCurrentDay() {
  return new Date().toLocaleDateString("en-US", { weekday: "long" });
}

export default function OpeningHours() {
  const today = getCurrentDay();

  return (
    <section className="py-24 bg-[#fdf6ee] dark:bg-[#1a1008]">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="w-14 h-14 bg-[#c17f3a]/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Clock size={24} className="text-[#c17f3a]" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#2c1810] dark:text-[#fdf6ee] mb-3">
            Opening Hours
          </h2>
          <p className="text-[#9a7a60] font-cormorant text-xl italic">
            We're open almost every day — fresh bakes await!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-[#251508] rounded-3xl overflow-hidden shadow-lg"
        >
          {hours.map((h, i) => {
            const isToday = h.day === today;
            return (
              <motion.div
                key={h.day}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={`flex items-center justify-between px-8 py-4 border-b border-[#f5e9d8] dark:border-[#2c1810] last:border-0 ${
                  isToday ? "bg-[#c17f3a]/10" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  {isToday ? (
                    <CheckCircle size={15} className="text-[#c17f3a]" />
                  ) : h.open ? (
                    <CheckCircle size={15} className="text-[#8a9e7a]" />
                  ) : (
                    <XCircle size={15} className="text-[#d4907a]" />
                  )}
                  <span
                    className={`font-medium text-sm ${
                      isToday
                        ? "text-[#c17f3a] font-bold"
                        : "text-[#2c1810] dark:text-[#fdf6ee]"
                    }`}
                  >
                    {h.day}
                    {isToday && (
                      <span className="ml-2 text-[10px] tracking-widest uppercase bg-[#c17f3a] text-white px-2 py-0.5 rounded-full font-bold">
                        Today
                      </span>
                    )}
                  </span>
                </div>
                <span
                  className={`text-sm font-medium ${
                    isToday ? "text-[#c17f3a]" : "text-[#9a7a60]"
                  }`}
                >
                  {h.open ? h.time : "Closed"}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[#9a7a60] text-sm mt-6 italic"
        >
          Fresh bakes available from 7am. Pre-order custom items at least 72 hours in advance.
        </motion.p>
      </div>
    </section>
  );
}
