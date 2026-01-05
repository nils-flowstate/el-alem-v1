import { Artwork, Series } from "@/lib/data";
import { motion } from "framer-motion";
import { Link } from "wouter";

interface ArtworkGridProps {
  items: Artwork[];
  title?: string;
}

export function ArtworkGrid({ items, title }: ArtworkGridProps) {
  return (
    <section className="py-24 px-6 md:px-12" id="works">
      {title && (
        <h3 className="text-2xl font-serif mb-12 text-center uppercase tracking-widest">{title}</h3>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
          >
            <Link href={`/work/${item.id}`} className="block">
              <div className="overflow-hidden aspect-[4/5] bg-gray-100 mb-4 relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
              <h4 className="text-lg font-serif group-hover:underline decoration-1 underline-offset-4">{item.title}</h4>
              <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">{item.year} &mdash; {item.technique}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Spotlight({ series }: { series: Series }) {
  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50 my-12" id="series">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Spotlight Serie</p>
          <h2 className="text-4xl md:text-6xl font-serif">{series.title}</h2>
          <div className="flex gap-4 text-sm text-gray-500 uppercase tracking-widest">
            <span>{series.year}</span>
            <span>&bull;</span>
            <span>{series.technique}</span>
            <span>&bull;</span>
            <span>{series.count} Werke</span>
          </div>
          <p className="text-lg font-light text-gray-600 leading-relaxed max-w-md">
            {series.description}
          </p>
          <Link href={`/series/${series.id}`} className="inline-block px-8 py-3 border border-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors duration-300 mt-4">
              Serie ansehen
          </Link>
        </div>
        
        <div className="order-1 md:order-2 relative aspect-square md:aspect-[4/3] bg-white p-4 shadow-xl rotate-1 hover:rotate-0 transition-transform duration-500">
          <img 
            src={series.image} 
            alt={series.title} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
