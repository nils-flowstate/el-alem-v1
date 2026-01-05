import { ARTIST_INFO } from "@/lib/data";
import { motion } from "framer-motion";

export function About() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative aspect-[3/4] max-w-md mx-auto md:mx-0"
      >
        <img 
          src={ARTIST_INFO.image} 
          alt={ARTIST_INFO.name} 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <h2 className="text-3xl md:text-4xl font-serif">Über {ARTIST_INFO.name}</h2>
        <p className="text-lg font-light leading-relaxed text-gray-600">
          {ARTIST_INFO.bio}
        </p>
        
        <div className="bg-gray-50 p-8 border-l-2 border-gray-200 italic font-serif text-xl text-gray-800 leading-loose">
          {ARTIST_INFO.poem.split('\n').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
