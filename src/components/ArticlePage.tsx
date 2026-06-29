import { useEffect } from "react";
import { motion } from "motion/react";
import { articles } from "../data";
import { Link } from "./Link";
import { Crown, ArrowLeft, Calendar, User, Clock, ShieldCheck, Gamepad2, ArrowUpRight, Award, MessageSquare } from "lucide-react";

interface ArticlePageProps {
  articleSlug: string;
}

export function ArticlePage({ articleSlug }: ArticlePageProps) {
  const article = articles.find((a) => a.slug === articleSlug);

  useEffect(() => {
    if (article) {
      document.title = `${article.metaTitle} | News Portal`;
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", article.metaDescription);
      }

      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute("content", article.metaKeywords);
      }
    }
  }, [article]);

  if (!article) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold font-serif text-gray-900">Article Not Found</h2>
        <p className="text-xs text-gray-500 mt-2 font-mono">The requested article could not be retrieved.</p>
        <Link to="/" className="inline-block mt-4 text-xs font-bold font-mono text-blue-600 hover:underline">
          Return to Homepage
        </Link>
      </div>
    );
  }

  // Get recommended articles in the same category, excluding the active one
  const recommendedArticles = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  const isEntertainment = article.category === "entertainment";

  return (
    <motion.div
      key={articleSlug}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* Back Button and Path navigation */}
      <div className="flex justify-between items-center text-xs font-mono text-gray-500">
        <Link to="/" className="inline-flex items-center hover:text-blue-600 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1.5" />
          <span>Back to News Home</span>
        </Link>
        <div className="hidden sm:flex space-x-1.5 capitalize">
          <Link to="/" className="hover:underline">home</Link>
          <span>/</span>
          <Link to={`/${article.category}`} className="hover:underline">{article.category}</Link>
          <span>/</span>
          <span className="text-gray-400 line-clamp-1 max-w-[150px]">{article.slug}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Article Core (Col span 8) */}
        <article className="lg:col-span-8 space-y-6">
          <header className="space-y-4">
            <div className="flex items-center space-x-2">
              <Link
                to={`/${article.category}`}
                className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider font-mono ${
                  isEntertainment
                    ? "bg-blue-50 text-blue-800 border border-blue-100"
                    : "bg-slate-100 text-slate-800 border border-slate-200"
                }`}
              >
                {isEntertainment && <Crown className="h-2.5 w-2.5 mr-1" />}
                {article.category}
              </Link>
              <span className="text-[10px] text-gray-400 font-mono flex items-center">
                <Calendar className="h-3 w-3 mr-1" />
                Published: {article.date}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight underline decoration-slate-100 decoration-4 underline-offset-4">
              {article.title}
            </h1>

            {/* Author Profile Bar */}
            <div className="flex items-center justify-between p-3 border-y border-gray-100 text-xs text-gray-500 font-mono">
              <div className="flex items-center space-x-2">
                <div className="h-7 w-7 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold font-sans">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <span className="font-semibold text-gray-900">{article.author}</span>
                  <span className="text-[10px] text-gray-400 block sm:inline sm:ml-2">Lead Correspondent</span>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="h-3.5 w-3.5 mr-1.5" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="overflow-hidden rounded-xl aspect-video bg-gray-50 border border-gray-100">
            <img
              src={article.coverImage}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="object-cover w-full h-full"
            />
          </div>

          {/* Article HTML Body Content */}
          <div
            className="prose max-w-none text-gray-800 text-sm sm:text-base leading-relaxed space-y-6 pt-4 font-sans font-normal"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Author footer disclaimer */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-gray-500 italic mt-8 leading-relaxed">
            The views and evaluations expressed in this article are independent and written for educational and informational purposes. This portal collaborates with authorized regional sports and gaming entertainment services like <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="underline text-blue-600 hover:text-blue-800 font-bold">Winbox App</a> and <a href="https://winbox666.online" target="_blank" rel="noopener noreferrer" className="underline text-blue-600 hover:text-blue-800 font-bold">Winbox Online Services</a> to bring secure, licensed leisure summaries directly to our readership.
          </div>
        </article>

        {/* Right Sidebar: Dynamic Promotion Widget (Col span 4) */}
        <div className="lg:col-span-4 space-y-6">
          {/* If the article is in the Entertainment category, show a rich promotion box */}
          {isEntertainment ? (
            <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-xl space-y-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center space-x-2 text-blue-400">
                <Award className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-blue-300">
                  Exclusive Winbox Guide
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif font-black text-xl leading-snug">
                  Claim Your 100% Winbox Welcome Bonus
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Start your gaming adventure on a premium footing. The official <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline font-semibold hover:text-blue-300">Winbox App</a> matches your initial deposit and awards free spins on JILI slots instantly!
                </p>
              </div>

              {/* Step checklist */}
              <div className="space-y-3 text-xs">
                <div className="flex items-start space-x-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5">1</div>
                  <p className="text-slate-200">
                    Visit the secure <a href="https://winbox666.online" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300 font-semibold">Winbox Online Portal</a> and download the iOS or Android client application.
                  </p>
                </div>
                <div className="flex items-start space-x-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5">2</div>
                  <p className="text-slate-200">Complete the instant registration form and establish your unique wallet ID.</p>
                </div>
                <div className="flex items-start space-x-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5">3</div>
                  <p className="text-slate-200">Unlock your deposit cashbacks and access a library of 1,000+ elite game titles.</p>
                </div>
              </div>

              {/* Direct backlinks CTAs */}
              <div className="space-y-2 pt-2 text-center">
                <a
                  href="https://winbox666.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Winbox Official Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://winbox666.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-bold font-mono uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Winbox Online Hub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[9px] text-slate-400 font-mono">
                <span className="flex items-center"><ShieldCheck className="h-3 w-3 text-emerald-400 mr-1" /> Licensed Agent</span>
                <span>Payouts &lt; 15 Mins</span>
              </div>
            </div>
          ) : (
            // Sidebar for standard categories (shows quick about and quick links to Entertainment category)
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
              <h3 className="font-serif font-black text-lg text-slate-900">About Our Journal</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The Global Daily is an independent news network dedicated to providing fast, analytical coverage of technology, financial markets, sports strategies, wellness, and digital entertainment.
              </p>
              <div className="border-t border-slate-200 pt-4 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-wider font-mono text-blue-600">Sponsored Entertainment</p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Looking for trusted gaming resources? Check out our <Link to="/entertainment" className="text-blue-600 font-bold hover:underline">Entertainment Category</Link> showcasing reviews and setup files for <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="underline text-blue-600 font-bold hover:text-blue-800">Winbox</a>.
                </p>
              </div>
            </div>
          )}

          {/* Social interaction or comment preview mock */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
            <h4 className="font-serif font-bold text-sm text-gray-900 flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4 text-blue-600" />
              <span>Reader Discussion (3)</span>
            </h4>
            <div className="space-y-3 text-xs leading-normal">
              <div className="space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <p className="font-semibold text-slate-800">Sarah Jennings</p>
                <p className="text-slate-600">Fascinating reporting. Appreciate the detailed insights into this sector!</p>
              </div>
              <div className="space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <p className="font-semibold text-slate-800">Alex Tan</p>
                <p className="text-slate-600">Very helpful layout. The links to the download pages are clean and virus-free, highly recommend.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Articles Grid at the Bottom */}
      {recommendedArticles.length > 0 && (
        <section className="space-y-6 pt-10 border-t border-slate-200">
          <div className="border-b-2 border-slate-900 pb-2">
            <h3 className="font-serif font-black text-xl text-slate-900">
              Recommended in {article.category}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedArticles.map((rec) => (
              <div key={rec.id} className="group flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <Link to={`/${rec.slug}`} className="block overflow-hidden rounded-lg aspect-video bg-gray-100">
                    <img
                      src={rec.coverImage}
                      alt={rec.title}
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full transform group-hover:scale-102 transition-transform duration-300"
                    />
                  </Link>
                  <Link to={`/${rec.slug}`} className="block mt-1">
                    <h4 className="font-serif font-bold text-sm sm:text-base text-gray-900 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                      {rec.title}
                    </h4>
                  </Link>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {rec.summary}
                  </p>
                </div>

                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-3 border-t border-gray-100 mt-2">
                  <span>By {rec.author}</span>
                  <span>{rec.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
