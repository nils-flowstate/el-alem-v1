import { Header, Footer } from "@/components/Layout";
import { HeroSlideshow } from "@/components/Hero";
import { About } from "@/components/About";
import { ArtworkGrid, Spotlight } from "@/components/Grid";
import { Contact } from "@/components/Contact";
import { ARTWORKS, SERIES, PUBLICATIONS } from "@/lib/data";
import { Link } from "wouter";

export default function Home() {
  const latestWorks = ARTWORKS.slice(0, 6);
  const spotlightSeries1 = SERIES[0];
  const spotlightSeries2 = SERIES[1];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-black selection:text-white">
      <Header />
      
      <main>
        <HeroSlideshow />
        
        <About />
        
        <ArtworkGrid items={latestWorks} title="Neueste Werke" />
        
        {spotlightSeries1 && <Spotlight series={spotlightSeries1} />}
        {spotlightSeries2 && <Spotlight series={spotlightSeries2} />}
        
        {/* Publications Grid */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto" id="texts">
          <h3 className="text-2xl font-serif mb-12 text-center uppercase tracking-widest">Texte & Kataloge</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {PUBLICATIONS.map(pub => (
              <Link key={pub.id} href={`/catalog/${pub.id}`} className="cursor-pointer group block">
                  <div className="aspect-[2/3] bg-gray-100 mb-4 shadow-md group-hover:shadow-xl transition-all duration-500 relative">
                     <img src={pub.cover} alt={pub.title} className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                  </div>
                  <h4 className="text-sm font-serif text-center">{pub.title}</h4>
                  <p className="text-xs text-center text-gray-400 mt-1 uppercase tracking-widest">{pub.type}</p>
              </Link>
            ))}
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
