import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Werke", href: "/#works" },
    { label: "Serien", href: "/#series" },
    { label: "Texte", href: "/#texts" },
    { label: "Kontakt", href: "/#contact" },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out flex items-center justify-between px-6 md:px-12 py-6",
        isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent"
      )}
    >
      <Link href="/" className="text-2xl md:text-3xl font-serif tracking-widest uppercase cursor-pointer z-50 relative mix-blend-difference text-primary">
          Erol / El-Âlem
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-8">
        {navItems.map((item) => (
          <a 
            key={item.label} 
            href={item.href}
            className="text-sm uppercase tracking-widest hover:text-gray-500 transition-colors duration-300"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Mobile Nav Toggle */}
      <button 
        className="md:hidden z-50 relative"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Nav Overlay */}
      <div className={cn(
        "fixed inset-0 bg-white flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden",
        mobileOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {navItems.map((item) => (
          <a 
            key={item.label} 
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="text-2xl font-serif hover:text-gray-500 transition-colors"
          >
            {item.label}
          </a>
        ))}
        <Link href="/admin/login" className="text-xs text-gray-300 mt-12 uppercase tracking-widest">
            Admin
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-white py-12 px-6 border-t border-gray-100 mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-400 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Erol / El-Âlem. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-gray-400 hover:text-black transition-colors uppercase">Impressum</a>
          <a href="#" className="text-xs text-gray-400 hover:text-black transition-colors uppercase">Datenschutz</a>
          <Link href="/admin/login" className="text-xs text-gray-400 hover:text-black transition-colors uppercase">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
