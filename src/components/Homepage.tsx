import { motion } from "motion/react";
import { articles, categories } from "../data";
import { Link } from "./Link";
import { ChevronRight, Flame, Gamepad2, ShieldCheck, Trophy, Sparkles, User, Clock, ArrowUpRight, Crown } from "lucide-react";

export function Homepage() {
  // Let's grab the technology hero article
  const heroArticle = articles.find(a => a.id === "tech-1") || articles[0];
  
  // Grab a few editor's picks
  const editorsPicks = articles.filter(a => ["biz-1", "sports-1", "lifestyle-1"].includes(a.id));

  // Grab the latest 3 entertainment articles
  const latestEntertainment = articles.filter(a => a.category === "entertainment").slice(0, 3);

  // Grab the rest of the general articles (one of each category)
  const categoryShowcase = [
    articles.find(a => a.id === "tech-2"),
    articles.find(a => a.id === "biz-3"),
    articles.find(a => a.id === "sports-2"),
    articles.find(a => a.id === "lifestyle-4"),
  ].filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-12"
    >
      {/* Editorial Bento Grid (Hero and Editor's Picks) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Main Hero Article (Col span 2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="border-b-2 border-gray-900 pb-2 flex justify-between items-center">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-gray-900 flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-red-600 fill-red-600" />
              <span>Lead Editorial Spotlight</span>
            </h2>
            <span className="font-mono text-[10px] text-gray-500">{heroArticle.date}</span>
          </div>

          <Link to={`/${heroArticle.slug}`} className="group block space-y-4">
            <div className="overflow-hidden rounded-lg aspect-video bg-gray-100 relative">
              <img
                src={heroArticle.coverImage}
                alt={heroArticle.title}
                referrerPolicy="no-referrer"
                className="object-cover w-full h-full transform group-hover:scale-102 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 bg-gray-900/90 text-white text-[10px] font-bold font-mono uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-xs">
                Technology
              </span>
            </div>
            
            <div className="space-y-2">
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 group-hover:text-blue-600 transition-colors leading-tight tracking-tight underline decoration-slate-100 decoration-4 underline-offset-4">
                {heroArticle.title}
              </h1>
              <p className="text-gray-600 text-sm leading-relaxed">
                {heroArticle.summary}
              </p>
            </div>
          </Link>

          <div className="flex items-center space-x-4 text-xs text-gray-500 font-mono pt-1">
            <span className="flex items-center"><User className="h-3.5 w-3.5 mr-1" /> By {heroArticle.author}</span>
            <span>•</span>
            <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1" /> {heroArticle.readTime}</span>
          </div>
        </div>

        {/* Right: Editor's Choice Sidebar */}
        <div className="space-y-4">
          <div className="border-b-2 border-gray-900 pb-2">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-gray-900 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />
              <span>Editor's Selection</span>
            </h2>
          </div>

          <div className="divide-y divide-gray-100 space-y-5">
            {editorsPicks.map((pick, idx) => (
              <div key={pick.id} className={`pt-4 ${idx === 0 ? "pt-0" : ""}`}>
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  {pick.category}
                </span>
                <Link to={`/${pick.slug}`} className="group block mt-2">
                  <h3 className="font-serif font-bold text-base text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {pick.title}
                  </h3>
                </Link>
                <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">
                  {pick.summary}
                </p>
                <div className="flex justify-between items-center mt-2.5 text-[10px] text-gray-400 font-mono">
                  <span>{pick.author}</span>
                  <span>{pick.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MID-BANNER: Highly Polished Winbox Premium Cyber Promotional Hub */}
      <section className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white border border-slate-800 shadow-xl py-10 px-6 sm:px-10 lg:px-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-500/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Copy (Col span 7) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-3 py-1 text-xs font-semibold text-blue-300 font-mono uppercase tracking-wider">
              <Trophy className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400 animate-bounce" />
              <span>Official Gaming partner</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Play Smarter, Win Faster with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-blue-200">Winbox App</span>
            </h2>
            
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Immerse yourself in Asia's most trusted entertainment ecosystem. Featuring thousands of high-payout slots, state-of-the-art live baccarat tables, dynamic sportsbooks, and immediate withdrawal capabilities. Download the app directly from verified sources.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-slate-300">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                <span>100% Secure Cryptographic Wallet</span>
              </div>
              <div className="flex items-center space-x-2">
                <Gamepad2 className="h-4.5 w-4.5 text-blue-400" />
                <span>Elite Providers: JILI, Pragmatic, Playtech</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="h-4.5 w-4.5 text-amber-400" />
                <span>Highest Winning RTP% &amp; Jackpots</span>
              </div>
              <div className="flex items-center space-x-2">
                <ArrowUpRight className="h-4.5 w-4.5 text-blue-400" />
                <span>24/7 Verified Customer Care Lobbies</span>
              </div>
            </div>

            {/* Backlink CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="https://winbox666.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono uppercase tracking-widest transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40"
              >
                <span>Winbox Official Site</span>
                <ArrowUpRight className="h-4 w-4 ml-2" />
              </a>
              <a
                href="https://winbox666.online"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-bold font-mono uppercase tracking-widest transition-all"
              >
                <span>Winbox Online Hub</span>
                <ArrowUpRight className="h-4 w-4 ml-2" />
              </a>
            </div>
          </div>

          {/* Graphical Mock (Col span 5) */}
          <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-center space-y-4 backdrop-blur-xs relative">
            <span className="absolute -top-3 right-4 bg-blue-600 text-white font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
              Safe &amp; Licensed
            </span>
            <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <Gamepad2 className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-lg text-white">Winbox Mobile Client</h3>
              <p className="text-xs text-slate-400 font-mono">Compatible with Android 10+ &amp; iOS 13+</p>
            </div>
            <div className="border-t border-slate-800 pt-4 text-xs space-y-2 text-left">
              <p className="text-[11px] text-slate-300 font-serif leading-relaxed italic">
                "Signing up was seamless. Payouts are automated and take less than 15 minutes to reach my local bank account."
              </p>
              <p className="text-[10px] text-slate-500 text-right font-mono">— Verified Malaysian Gamer, June 2026</p>
            </div>
            <div className="pt-2 text-[10px] text-slate-500 leading-normal font-mono flex items-center justify-center gap-1">
              <span>Backed by </span>
              <a href="https://winbox666.com" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">winbox666.com</a>
              <span> and </span>
              <a href="https://winbox666.online" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">winbox666.online</a>
            </div>
          </div>

        </div>
      </section>

      {/* Category Showcases Section (Technology, Business, Sports, Lifestyle) */}
      <section className="space-y-6">
        <div className="border-b-2 border-gray-900 pb-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-gray-900">
            Latest Analytical Coverage
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryShowcase.map((art) => {
            if (!art) return null;
            return (
              <div key={art.id} className="group space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <Link to={`/${art.slug}`} className="block overflow-hidden rounded-md aspect-video bg-gray-100">
                    <img
                      src={art.coverImage}
                      alt={art.title}
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full transform group-hover:scale-103 transition-transform duration-300"
                    />
                  </Link>
                  <span className="text-[9px] uppercase font-mono font-bold tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                    {art.category}
                  </span>
                  <Link to={`/${art.slug}`} className="block">
                    <h4 className="font-serif font-bold text-sm text-gray-900 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                      {art.title}
                    </h4>
                  </Link>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
                
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-3 border-t border-gray-100 mt-2">
                  <span>{art.author}</span>
                  <span>{art.date}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Entertainment / Winbox Review Feed */}
      <section className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-6">
        <div className="flex justify-between items-end border-b border-slate-200 pb-2">
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-900 flex items-center gap-1.5">
              <Crown className="h-4 w-4 text-blue-600" />
              <span>Winbox &amp; Entertainment Coverage</span>
            </h2>
            <p className="text-xs text-slate-600 font-serif mt-1">Detailed slot guides, payout metrics, and reward plans.</p>
          </div>
          <Link to="/entertainment" className="text-xs font-bold font-mono text-blue-600 hover:text-blue-800 flex items-center gap-0.5">
            <span>View All 10 Articles</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestEntertainment.map((art) => (
            <div key={art.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between group hover:border-blue-300 hover:shadow-md transition-all duration-300">
              <div className="space-y-3">
                <div className="overflow-hidden rounded-lg aspect-video bg-slate-50">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full transform group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <span className="inline-flex items-center gap-1 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded text-[9px] font-bold text-blue-700 uppercase font-mono tracking-wider">
                  Winbox Promo
                </span>
                <Link to={`/${art.slug}`} className="block">
                  <h4 className="font-serif font-bold text-sm sm:text-base text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {art.title}
                  </h4>
                </Link>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                  {art.summary}
                </p>
              </div>

              <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-4 border-t border-gray-100 mt-4">
                <span>{art.author}</span>
                <span>{art.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </motion.div>
  );
}
