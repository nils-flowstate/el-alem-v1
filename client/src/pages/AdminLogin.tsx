import { useState } from "react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock Auth
    if (email === "admin@kunst-el-alem.de" && password === "admin") {
      localStorage.setItem("isAdmin", "true");
      setLocation("/admin");
    } else {
      toast({
        variant: "destructive",
        title: "Fehler",
        description: "Ungültige Zugangsdaten (Tipp: admin@kunst-el-alem.de / admin)",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-serif text-center mb-8 uppercase tracking-widest">Atelier Verwaltung</h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">E-Mail</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors"
              placeholder="admin@kunst-el-alem.de"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Passwort</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors"
              placeholder="•••••"
            />
          </div>
          <button 
            type="submit"
            className="w-full py-3 bg-black text-white text-xs uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors"
          >
            Anmelden
          </button>
        </form>
        <div className="mt-8 text-center">
            <a href="/" className="text-xs text-gray-400 hover:text-black transition-colors">Zurück zur Website</a>
        </div>
      </div>
    </div>
  );
}
