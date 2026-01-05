import { Header, Footer } from "@/components/Layout";
import { useParams, Link } from "wouter";
import { ARTWORKS, SERIES } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export default function WorkDetail() {
  const { id } = useParams();
  const work = ARTWORKS.find(w => w.id === id);

  if (!work) return <div>Nicht gefunden</div>;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center text-xs uppercase tracking-widest text-gray-500 hover:text-black mb-12 transition-colors">
            <ArrowLeft size={14} className="mr-2" /> Zurück
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="bg-gray-50 p-2 md:p-8">
            <img src={work.image} alt={work.title} className="w-full h-auto shadow-sm" />
          </div>
          
          <div className="space-y-8 sticky top-32">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-serif">{work.title}</h1>
              {work.seriesId && (
                <p className="text-gray-500 uppercase tracking-widest text-sm">
                  Serie: {SERIES.find(s => s.id === work.seriesId)?.title}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-y-4 text-sm border-t border-b border-gray-100 py-8">
              <span className="text-gray-500">Jahr</span>
              <span>{work.year}</span>
              
              <span className="text-gray-500">Technik</span>
              <span>{work.technique}</span>
              
              <span className="text-gray-500">Maße</span>
              <span>{work.dimensions}</span>
              
              <span className="text-gray-500">Preis</span>
              <span>{work.price}</span>
            </div>

            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full py-4 bg-black text-white text-xs uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors"
            >
              Anfragen
            </button>
            
            {/* Mock Comments */}
            <div className="pt-12 border-t border-gray-100">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Gedanken zum Werk</h3>
              <div className="space-y-6">
                 <div className="text-sm text-gray-600">
                    <p className="mb-2">"Die Tiefe in diesem Bild ist unglaublich. Es zieht einen förmlich hinein."</p>
                    <span className="text-xs text-gray-400">&mdash; Maria K., Kunsthistorikerin</span>
                 </div>
              </div>
              <div className="mt-8">
                <input 
                    type="text" 
                    placeholder="Einen Gedanken hinterlassen..." 
                    className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-black"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
