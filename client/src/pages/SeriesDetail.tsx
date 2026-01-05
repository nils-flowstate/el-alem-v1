import { Header, Footer } from "@/components/Layout";
import { useParams, Link } from "wouter";
import { ARTWORKS, SERIES } from "@/lib/data";
import { ArrowLeft } from "lucide-react";
import { ArtworkGrid } from "@/components/Grid";

export default function SeriesDetail() {
  const { id } = useParams();
  const series = SERIES.find(s => s.id === id);
  const works = ARTWORKS.filter(w => w.seriesId === id);

  if (!series) return <div>Nicht gefunden</div>;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center text-xs uppercase tracking-widest text-gray-500 hover:text-black mb-12 transition-colors">
            <ArrowLeft size={14} className="mr-2" /> Zurück zur Übersicht
        </Link>

        {/* Series Header */}
        <div className="grid md:grid-cols-2 gap-12 mb-24 items-center">
            <div className="space-y-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Serie</p>
                <h1 className="text-4xl md:text-6xl font-serif">{series.title}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 uppercase tracking-widest">
                    <span>{series.year}</span>
                    <span>&bull;</span>
                    <span>{series.technique}</span>
                    <span>&bull;</span>
                    <span>{series.count} Werke</span>
                </div>
                <p className="text-lg font-light text-gray-600 leading-relaxed">
                    {series.description}
                </p>
                
                <div className="pt-8">
                     <button 
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-8 py-3 bg-black text-white text-xs uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors"
                     >
                        Serie Anfragen
                     </button>
                </div>
            </div>
            <div className="aspect-square bg-gray-50 p-4">
                <img src={series.image} alt={series.title} className="w-full h-full object-cover shadow-lg" />
            </div>
        </div>

        {/* Works in Series */}
        <div className="border-t border-gray-100 pt-24">
            <h3 className="text-2xl font-serif mb-12 text-center uppercase tracking-widest">Werke dieser Serie</h3>
            <ArtworkGrid items={works} />
        </div>

        {/* Mock Comments */}
        <div className="mt-24 pt-12 border-t border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Gästebuch zur Serie</h3>
            <div className="space-y-6">
                 <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-sm">
                    <p className="mb-2 italic">"Eine wunderbare Zusammenstellung. Besonders die Lichtführung fasziniert mich."</p>
                    <span className="text-xs text-gray-400">&mdash; Thomas H.</span>
                 </div>
            </div>
            <div className="mt-8">
                <input 
                    type="text" 
                    placeholder="Kommentar schreiben..." 
                    className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-black bg-transparent"
                />
            </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
