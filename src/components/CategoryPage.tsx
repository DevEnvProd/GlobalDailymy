import { useEffect } from "react";
import { motion } from "motion/react";
import { articles, categories } from "../data";
import { Link } from "./Link";
import { Crown, Gamepad2, ArrowUpRight, ShieldCheck, Trophy, Sparkles, User, Clock } from "lucide-react";

interface CategoryPageProps {
  categorySlug: string;
}

export function CategoryPage({ categorySlug }: CategoryPageProps) {
  const category = categories.find((c) => c.slug === categorySlug);
  const filteredArticles = articles.filter((a) => a.category === categorySlug);

  useEffect(() => {
    if (category) {
      document.title = `${category.name} | News Portal with Entertainment Hub`;
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", category.description);
      }
    }
  }, [category]);

  if (!category) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold font-serif text-gray-900">Category Not Found</h2>
        <p className="text-xs text-gray-500 mt-2 font-mono">The requested news category does not exist.</p>
        <Link to="/" className="inline-block mt-4 text-xs font-bold font-mono text-blue-600 hover:underline">
          Return to Homepage
        </Link>
      </div>
    );
  }

  const isEntertainment = categorySlug === "entertainment";

  return (
    <motion.div
      key={categorySlug}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* Category Header */}
      <div className={`rounded-2xl p-6 sm:p-10 border ${
        isEntertainment 
          ? "bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white border-slate-800 shadow-xl" 
          : "bg-slate-50 border-slate-200 text-slate-900 shadow-xs"
      }`}>
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center space-x-2">
            {isEntertainment ? (
              <span className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-500/30 rounded-full px-3 py-1 text-[11px] font-bold text-blue-300 font-mono uppercase tracking-wider">
                <Crown className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                <span>Premium Featured Category</span>
              </span>
            ) : (
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
                News Section
              </span>
            )}
          </div>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none">
            {category.name}
          </h1>
          
          <p className={`text-sm sm:text-base leading-relaxed ${isEntertainment ? "text-slate-300" : "text-slate-600"}`}>
            {category.description}
          </p>

          {/* Special action buttons for Entertainment category header */}
          {isEntertainment && (
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://winbox666.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold font-mono uppercase tracking-widest transition-colors shadow-lg shadow-blue-600/30"
              >
                <span>Winbox Official</span>
                <ArrowUpRight className="h-3.5 w-3.5 ml-1.5" />
              </a>
              <a
                href="https://winbox666.online"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-[11px] font-bold font-mono uppercase tracking-widest transition-colors"
              >
                <span>Winbox Online</span>
                <ArrowUpRight className="h-3.5 w-3.5 ml-1.5" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Main Articles Grid */}
      <div className="space-y-6">
        <div className="border-b border-gray-200 pb-2 flex justify-between items-center">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-gray-500">
            {filteredArticles.length} Published Articles
          </h2>
          {isEntertainment && (
            <span className="text-[10px] font-mono text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full font-bold">
              ★ All 10 Promoted Articles Active
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <div
              key={art.id}
              className={`rounded-xl overflow-hidden border flex flex-col justify-between group ${
                isEntertainment 
                  ? "bg-white border-slate-200 hover:border-blue-300 hover:shadow-md hover:shadow-blue-500/10" 
                  : "bg-white border-slate-200 hover:border-blue-300 hover:shadow-md"
              } transition-all duration-300`}
            >
              <div className="space-y-4">
                {/* Image Section */}
                <div className="overflow-hidden aspect-video bg-gray-50 relative">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full transform group-hover:scale-102 transition-transform duration-500"
                  />
                  {isEntertainment && (
                    <div className="absolute top-3 left-3 bg-blue-600/95 text-white font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md backdrop-blur-xs flex items-center gap-1">
                      <Gamepad2 className="h-2.5 w-2.5" />
                      <span>Winbox Promo</span>
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="px-5 space-y-2">
                  <Link to={`/${art.slug}`} className="block">
                    <h3 className="font-serif font-black text-base sm:text-lg text-gray-900 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                      {art.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                    {art.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className={`px-5 py-3 mt-4 border-t flex justify-between items-center text-[10px] text-gray-400 font-mono ${
                isEntertainment ? "border-blue-50 bg-blue-50/5" : "border-slate-50 bg-slate-50/30"
              }`}>
                <span className="flex items-center gap-1 text-gray-500"><User className="h-3 w-3" /> {art.author}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {art.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lower Promo Block for non-entertainment categories or special partner footer inside category page */}
      {isEntertainment && (
        <section className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 text-center space-y-4 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <Gamepad2 className="h-10 w-10 text-blue-400 mx-auto" />
            <h3 className="font-serif text-2xl font-black tracking-tight text-white">Ready to Join the Fun?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Register a secure profile with Malaysia's most trustworthy gaming brand. Place wagers on sportsbooks, test your luck on over 1,000 unique slot machine configurations, and participate in daily tournaments with massive cash prize pots.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4 text-xs font-mono font-bold uppercase tracking-widest">
              <a
                href="https://winbox666.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-[10px] transition-colors shadow-lg shadow-blue-600/30"
              >
                Go to Winbox666.com
              </a>
              <a
                href="https://winbox666.online"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-[10px] transition-colors"
              >
                Go to Winbox666.online
              </a>
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
}
