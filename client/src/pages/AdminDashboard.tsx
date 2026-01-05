import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { ARTWORKS, SERIES, Artwork } from "@/lib/data";
import { Plus, Trash2, Eye, EyeOff, LogOut, LayoutGrid, Image as ImageIcon, MessageSquare, Mail } from "lucide-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'works' | 'series' | 'inquiries'>('works');
  
  // Mock State for CRUD
  const [works, setWorks] = useState<Artwork[]>(ARTWORKS);

  useEffect(() => {
    if (localStorage.getItem("isAdmin") !== "true") {
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const toggleVisibility = (id: string) => {
    setWorks(works.map(w => w.id === id ? { ...w, isVisible: !w.isVisible } : w));
  };

  const deleteWork = (id: string) => {
    if (confirm("Wirklich löschen?")) {
      setWorks(works.filter(w => w.id !== id));
    }
  };

  const logout = () => {
    localStorage.removeItem("isAdmin");
    setLocation("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-10 hidden md:flex">
        <div className="p-8 border-b border-gray-100">
          <h2 className="text-xl font-serif tracking-widest">ADMIN</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('works')}
            className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${activeTab === 'works' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <ImageIcon size={18} /> Werke
          </button>
          <button 
            onClick={() => setActiveTab('series')}
            className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${activeTab === 'series' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <LayoutGrid size={18} /> Serien
          </button>
          <button 
            onClick={() => setActiveTab('inquiries')}
            className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3 ${activeTab === 'inquiries' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Mail size={18} /> Anfragen <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">3</span>
          </button>
        </nav>
        <div className="p-4 border-t border-gray-100">
          <Link href="/" className="block w-full text-left px-4 py-3 text-sm text-gray-500 hover:text-black mb-2">
             Zur Website
          </Link>
          <button onClick={logout} className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-md flex items-center gap-2">
            <LogOut size={16} /> Abmelden
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <div className="max-w-5xl mx-auto">
          
          <header className="flex justify-between items-center mb-12">
            <h1 className="text-3xl font-serif capitalize">{activeTab === 'works' ? 'Werkverzeichnis' : activeTab === 'series' ? 'Serien Übersicht' : 'Posteingang'}</h1>
            {activeTab === 'works' && (
              <button className="bg-black text-white px-4 py-2 text-sm uppercase tracking-widest flex items-center gap-2 hover:bg-gray-800 transition-colors">
                <Plus size={16} /> Neues Werk
              </button>
            )}
          </header>

          {activeTab === 'works' && (
            <div className="bg-white shadow-sm rounded-lg overflow-hidden border border-gray-100">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="p-4 text-xs uppercase tracking-widest font-medium text-gray-500">Bild</th>
                    <th className="p-4 text-xs uppercase tracking-widest font-medium text-gray-500">Titel</th>
                    <th className="p-4 text-xs uppercase tracking-widest font-medium text-gray-500">Kategorie</th>
                    <th className="p-4 text-xs uppercase tracking-widest font-medium text-gray-500">Jahr</th>
                    <th className="p-4 text-xs uppercase tracking-widest font-medium text-gray-500">Status</th>
                    <th className="p-4 text-xs uppercase tracking-widest font-medium text-gray-500 text-right">Aktionen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {works.map((work) => (
                    <tr key={work.id} className="group hover:bg-gray-50 transition-colors">
                      <td className="p-4 w-24">
                        <img src={work.image} className="w-12 h-12 object-cover rounded-sm bg-gray-200" alt="" />
                      </td>
                      <td className="p-4 font-medium">{work.title}</td>
                      <td className="p-4 text-sm text-gray-500 capitalize">{work.category}</td>
                      <td className="p-4 text-sm text-gray-500">{work.year}</td>
                      <td className="p-4">
                        <button 
                          onClick={() => toggleVisibility(work.id)}
                          className={`text-xs px-2 py-1 rounded-full border ${work.isVisible ? 'border-green-200 bg-green-50 text-green-700' : 'border-gray-200 bg-gray-100 text-gray-500'}`}
                        >
                          {work.isVisible ? 'Sichtbar' : 'Versteckt'}
                        </button>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => toggleVisibility(work.id)} className="p-2 text-gray-400 hover:text-black" title="Sichtbarkeit">
                            {work.isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                          <button onClick={() => deleteWork(work.id)} className="p-2 text-gray-400 hover:text-red-600" title="Löschen">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-4">
               {/* Mock Inquiries */}
               {[1, 2, 3].map((i) => (
                 <div key={i} className="bg-white p-6 shadow-sm border border-gray-100 rounded-lg cursor-pointer hover:border-black transition-colors">
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold">Dr. Markus Weber</h4>
                        <span className="text-xs text-gray-400">vor 2 Std</span>
                    </div>
                    <p className="text-xs uppercase tracking-widest text-blue-600 mb-4">Preisanfrage: Composition No. 5</p>
                    <p className="text-gray-600 text-sm">Guten Tag, ich interessiere mich sehr für dieses Werk. Können Sie mir bitte den Preis nennen und ob ein Versand nach München möglich wäre?</p>
                 </div>
               ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
