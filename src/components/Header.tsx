import { useState, useEffect } from "react";
import { Newspaper, Menu, X, Calendar, Crown, ExternalLink } from "lucide-react";
import { categories } from "../data";
import { Link } from "./Link";

interface HeaderProps {
  currentPath: string;
}

export function Header({ currentPath }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    // Format date in editorial style: e.g., "Monday, June 29, 2026"
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    setFormattedDate(new Date().toLocaleDateString("en-US", options));
  }, []);

  // Check which category is currently active
  const getActiveCategory = () => {
    const cleanPath = currentPath.substring(1).split("?")[0];
    const matchedCategory = categories.find((c) => c.slug === cleanPath);
    return matchedCategory ? matchedCategory.slug : "";
  };

  const activeCategory = getActiveCategory();

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 border-b-4 border-blue-600 shadow-md">
      {/* Top Bar (Date, Branding, Social Links) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="flex justify-between items-center h-12 text-xs text-slate-400">
          <div className="flex items-center space-x-2 font-mono">
            <Calendar className="h-3.5 w-3.5 text-blue-500" />
            <span className="font-bold uppercase tracking-wider">{formattedDate || "June 29, 2026"}</span>
          </div>
          
          <div className="hidden md:flex space-x-6 font-mono tracking-wider uppercase text-[10px]">
            <span>Edition: Global Hub</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-600 text-white uppercase tracking-wider animate-pulse">
              ● Live Updates
            </span>
          </div>
        </div>
      </div>

      {/* Main Branding Logo Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Link to="/" className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 text-white rounded-md">
              <Newspaper className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-black tracking-tighter text-white block leading-none uppercase">
                GLOBAL<span className="text-blue-500">DAILY</span>
              </h1>
              <span className="text-[10px] uppercase tracking-widest font-mono text-slate-400 block mt-1">
                Verified Independent Journalism
              </span>
            </div>
          </Link>
        </div>

        {/* Promo quick callout */}
        <div className="hidden lg:flex items-center bg-slate-800/60 border border-slate-700 rounded-lg p-2 max-w-sm">
          <div className="p-1.5 bg-blue-600 text-white rounded-md mr-3">
            <Crown className="h-4 w-4 text-yellow-400 fill-yellow-400" />
          </div>
          <div className="text-left">
            <p className="text-[11px] font-bold text-blue-400 uppercase tracking-wider leading-tight">Featured Gaming Partner</p>
            <p className="text-[10px] text-slate-300 leading-tight">
              Play securely at <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="underline font-bold hover:text-blue-300">Winbox</a> with verified withdrawal protection.
            </p>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-hidden"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Navigation Links Bar */}
      <nav className="hidden md:block bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 py-1.5 overflow-x-auto scrollbar-none">
            <Link
              to="/"
              className={`px-4 py-2 text-xs font-bold tracking-wide uppercase transition-colors rounded-md ${
                currentPath === "/"
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              Home
            </Link>
            
            {categories.map((cat) => {
              const isEnt = cat.slug === "entertainment";
              const isActive = activeCategory === cat.slug;
              return (
                <Link
                  key={cat.id}
                  to={`/${cat.slug}`}
                  className={`px-4 py-2 text-xs font-bold tracking-wide uppercase transition-colors rounded-md flex items-center space-x-1.5 ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : isEnt
                      ? "text-blue-400 hover:bg-blue-500/10 font-black"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  {isEnt && <Crown className="h-3 w-3 text-yellow-400 fill-yellow-400" />}
                  <span>{cat.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 py-3 px-4 space-y-2">
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-md text-sm font-bold ${
              currentPath === "/"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            Home
          </Link>
          
          {categories.map((cat) => {
            const isEnt = cat.slug === "entertainment";
            const isActive = activeCategory === cat.slug;
            return (
              <Link
                key={cat.id}
                to={`/${cat.slug}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-md text-sm font-bold flex items-center space-x-2 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : isEnt
                    ? "text-blue-400 bg-blue-500/10 font-black"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {isEnt && <Crown className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />}
                <span>{cat.name}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
