import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ARTWORKS, SERIES } from "@/lib/data";

export function HeroSlideshow() {
  // Combine artworks and series covers for the slideshow
  const slides = [
    ...ARTWORKS.slice(0, 3), 
    ...SERIES.map(s => ({...s, image: s.image}))
  ].slice(0, 5); // Take top 5

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src={slides[current].image} 
            alt={slides[current].title} 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/20" /> {/* Subtle overlay */}
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-12 left-6 md:left-12 text-white z-10 max-w-2xl">
        <motion.h2 
          key={`title-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-4xl md:text-6xl font-serif mb-2"
        >
          {slides[current].title}
        </motion.h2>
        <motion.p 
          key={`desc-${current}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm md:text-base uppercase tracking-widest opacity-80"
        >
          {slides[current].technique || 'Serie'} &mdash; {slides[current].year}
        </motion.p>
      </div>

      {/* Controls */}
      <div className="absolute bottom-12 right-6 md:right-12 flex gap-4 z-20">
        <button onClick={prev} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
          <ArrowLeft size={24} />
        </button>
        <button onClick={next} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
          <ArrowRight size={24} />
        </button>
      </div>
      
      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === current ? "bg-white w-6" : "bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
