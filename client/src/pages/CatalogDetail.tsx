import { Header, Footer } from "@/components/Layout";
import { useParams, Link } from "wouter";
import { PUBLICATIONS } from "@/lib/data";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CatalogDetail() {
  const { id } = useParams();
  const pub = PUBLICATIONS.find(p => p.id === id);
  const [page, setPage] = useState(0);
  const totalPages = 8; // Mock pages

  if (!pub) return <div>Nicht gefunden</div>;

  const nextPage = () => setPage(p => Math.min(p + 1, totalPages - 1));
  const prevPage = () => setPage(p => Math.max(p - 1, 0));

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="pt-32 pb-24 px-6 md:px-12 flex flex-col items-center">
        <Link href="/" className="inline-flex items-center text-xs uppercase tracking-widest text-gray-500 hover:text-black mb-8 transition-colors self-start max-w-7xl mx-auto w-full">
            <ArrowLeft size={14} className="mr-2" /> Zurück
        </Link>

        <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-serif mb-2">{pub.title}</h1>
            <p className="text-xs uppercase tracking-widest text-gray-500">Klicken zum Blättern</p>
        </div>

        {/* Book Viewer Mockup */}
        <div className="relative w-full max-w-4xl aspect-[3/2] bg-transparent flex items-center justify-center perspective-1000">
            
            {/* Book Spine / Shadow */}
            <div className="absolute inset-y-4 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-black/20 to-transparent z-10 blur-sm pointer-events-none" />

            <div className="relative w-full h-full flex bg-white shadow-2xl overflow-hidden rounded-sm">
                 {/* Left Page */}
                 <div className="flex-1 bg-[#fdfbf7] p-8 md:p-12 flex flex-col justify-between border-r border-gray-200">
                    <div className="text-xs text-gray-300 font-mono text-right">{page * 2 > 0 ? page * 2 : ''}</div>
                    
                    <div className="flex-1 flex items-center justify-center">
                        {page === 0 ? (
                            <img src={pub.cover} className="w-2/3 shadow-md" alt="Cover" />
                        ) : (
                            <div className="text-sm font-serif leading-loose text-gray-600 max-w-xs">
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                                <p className="mt-4">Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                            </div>
                        )}
                    </div>
                 </div>

                 {/* Right Page */}
                 <div className="flex-1 bg-[#fdfbf7] p-8 md:p-12 flex flex-col justify-between">
                    <div className="text-xs text-gray-300 font-mono text-left">{(page * 2) + 1}</div>
                    
                    <div className="flex-1 flex items-center justify-center">
                         {page === 0 ? (
                            <div className="text-center">
                                <h2 className="text-xl font-serif mb-4 uppercase tracking-widest">{pub.title}</h2>
                                <p className="text-xs text-gray-400">{pub.year}</p>
                            </div>
                         ) : (
                             <img src={pub.cover} className="w-full h-full object-cover opacity-10 grayscale" alt="Art" />
                         )}
                    </div>
                 </div>
                 
                 {/* Click Areas for Flipping */}
                 <div className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize z-20" onClick={prevPage} title="Vorherige Seite" />
                 <div className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize z-20" onClick={nextPage} title="Nächste Seite" />
            </div>

        </div>

        <div className="mt-8 flex gap-4 text-xs uppercase tracking-widest text-gray-400">
            <button onClick={prevPage} disabled={page===0} className="hover:text-black disabled:opacity-30">Zurück</button>
            <span>Seite {page + 1} / {totalPages}</span>
            <button onClick={nextPage} disabled={page===totalPages-1} className="hover:text-black disabled:opacity-30">Weiter</button>
        </div>

      </main>
      <Footer />
    </div>
  );
}
