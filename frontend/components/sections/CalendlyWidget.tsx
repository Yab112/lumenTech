"use client";

import { FaCalendar } from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const CalendlyEmbed = () => {
  const [calendlyUrl, setCalendlyUrl] = useState<string>("");

  useEffect(() => {
    // Get the current domain (works for both dev and production)
    const domain =
      typeof window !== "undefined" ? window.location.hostname : "lumen.com.et";

    // Build the Calendly URL with dynamic domain
    const url = `https://calendly.com/lumenaddis/30min?embed_domain=${domain}&embed_type=Inline`;
    setCalendlyUrl(url);
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-slate-900" id="book-me">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-600 dark:bg-slate-200 text-white dark:text-slate-900 text-sm font-semibold rounded-full mb-6 shadow-lg">
            <FaCalendar className="w-4 h-4 mr-2" />
            Free 30-Min Discovery Call
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-semibold  dark:text-white mb-6 leading-tight text-blue-600">
            Let's Build Something
            <span className="block text-slate-800 dark:text-white mb-8">
              Amazing Together
            </span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-6">
            Schedule a free consultation with our expert team. No pressure, no
            obligations - just a professional chat about your project.
          </p>
        </motion.div>

        {/* Calendly Embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg">
            {calendlyUrl && (
              <iframe
                src={calendlyUrl}
                width="100%"
                height="700"
                frameBorder="0"
                title="Schedule a meeting"
                className="w-full"
                style={{ minHeight: "700px" }}
              />
            )}
          </div>
        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-slate-500 dark:text-slate-400 mt-8 text-base sm:text-lg"
        >
          No pressure. No obligations. Just a professional consultation about
          your project.
        </motion.p>
      </div>
    </section>
  );
};

export default CalendlyEmbed;
