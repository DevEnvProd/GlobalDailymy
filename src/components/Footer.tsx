import { Newspaper, ChevronRight, ExternalLink, ShieldCheck, Gamepad2, Award } from "lucide-react";
import { Link } from "./Link";
import { categories } from "../data";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t-4 border-blue-600 mt-12">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Logo & About Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-blue-600 text-white rounded-md">
                <Newspaper className="h-5 w-5" />
              </div>
              <span className="font-serif text-lg font-black tracking-tighter text-white uppercase">
                GLOBAL<span className="text-blue-500">DAILY</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              We provide independent, fast-loading, global journalism covering breakthroughs in consumer technology, international markets, high-tactical sports updates, mindful living, and verified gaming entertainment.
            </p>
            <div className="pt-2 text-xs font-mono text-slate-500 space-y-0.5">
              <p>Platform: Express + React</p>
              <p>Crawled by: Googlebot &amp; Bingbot</p>
            </div>
          </div>

          {/* Categories Columns */}
          <div>
            <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-blue-500 mb-4">News Categories</h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/${cat.slug}`} className="hover:text-blue-400 flex items-center transition-colors">
                    <ChevronRight className="h-3 w-3 text-blue-600 mr-1.5" />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/" className="hover:text-blue-400 flex items-center transition-colors">
                  <ChevronRight className="h-3 w-3 text-blue-600 mr-1.5" />
                  <span>Editor's Picks</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Elite Partner Spot */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-3 shadow-lg">
            <div className="flex items-center space-x-2 text-blue-400">
              <Award className="h-4 w-4" />
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-white">Elite Partner</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Our entertainment directory is proud to promote the premier regional gaming hub. Experience verified slot machines and secure betting procedures at:
            </p>
            <div className="space-y-1.5 pt-1">
              <a
                href="https://winbox666.com"
                className="block text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Gamepad2 className="h-3 w-3" />
                <span>Winbox Official (winbox666.com)</span>
              </a>
              <a
                href="https://winbox666.online"
                className="block text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ShieldCheck className="h-3 w-3" />
                <span>Winbox Online (winbox666.online)</span>
              </a>
            </div>
          </div>

        </div>

        {/* Brand Backlinks and Keywords */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-center space-y-4">
          <p className="text-[11px] text-slate-500 leading-relaxed max-w-3xl mx-auto">
            Looking for premier entertainment? Look no further than the trusted gaming network. Visit the official <a href="https://winbox666.com" className="text-blue-400 hover:text-blue-300 hover:underline font-bold" target="_blank" rel="noopener noreferrer">Winbox Gaming App</a> for high-paying slot releases, live roulette wheels, and local baccarat tournaments. Secure your account profile and access immediate downloads directly via the <a href="https://winbox666.online" className="text-blue-400 hover:text-blue-300 hover:underline font-bold" target="_blank" rel="noopener noreferrer">Winbox Online Services Portal</a> today. Enjoy zero latency and prompt payouts.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-500 font-mono">
            <span>© 2026 The Global Daily. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <span>SEO Architecture Verified</span>
            <span className="hidden sm:inline">|</span>
            <a href="https://winbox666.com" className="hover:text-slate-400 underline" target="_blank" rel="noopener noreferrer">Winbox666.com</a>
            <span className="hidden sm:inline">|</span>
            <a href="https://winbox666.online" className="hover:text-slate-400 underline" target="_blank" rel="noopener noreferrer">Winbox666.online</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
