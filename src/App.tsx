import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Homepage } from "./components/Homepage";
import { CategoryPage } from "./components/CategoryPage";
import { ArticlePage } from "./components/ArticlePage";
import { categories, articles } from "./data";

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Listen for back/forward popstate actions
    window.addEventListener("popstate", handleLocationChange);

    // Custom interceptor for internal routing pushes
    const originalPushState = window.history.pushState;
    window.history.pushState = function (...args) {
      const result = originalPushState.apply(this, args);
      handleLocationChange();
      return result;
    };

    const originalReplaceState = window.history.replaceState;
    window.history.replaceState = function (...args) {
      const result = originalReplaceState.apply(this, args);
      handleLocationChange();
      return result;
    };

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, []);

  const renderContent = () => {
    if (currentPath === "/") {
      return <Homepage />;
    }

    const cleanPath = currentPath.substring(1).replace(/\/$/, "").split("?")[0];

    // Check if path matches a category slug
    const matchedCategory = categories.find((c) => c.slug === cleanPath);
    if (matchedCategory) {
      return <CategoryPage categorySlug={matchedCategory.slug} />;
    }

    // Check if path matches an article slug
    const matchedArticle = articles.find((a) => a.slug === cleanPath);
    if (matchedArticle) {
      return <ArticlePage articleSlug={matchedArticle.slug} />;
    }

    // Support legacy paths just in case (optional, but keep for robustness)
    if (currentPath.startsWith("/category/")) {
      const categorySlug = currentPath.substring("/category/".length).replace(/\/$/, "").split("?")[0];
      return <CategoryPage categorySlug={categorySlug} />;
    }

    if (currentPath.startsWith("/article/")) {
      const articleSlug = currentPath.substring("/article/".length).replace(/\/$/, "").split("?")[0];
      return <ArticlePage articleSlug={articleSlug} />;
    }

    // 404 fallback page
    return (
      <div className="text-center py-24 space-y-6">
        <div className="max-w-md mx-auto space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-black text-gray-950">404</h1>
          <h2 className="font-serif text-xl font-bold text-gray-800">Article or Section Not Found</h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            The page you are trying to visit might have been archived or moved. Ensure the slug is written correctly or return to our homepage.
          </p>
        </div>
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, "", "/");
            }}
            className="inline-flex justify-center items-center px-6 py-2.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold font-mono uppercase tracking-widest transition-colors"
          >
            Back to News Home
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-gray-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Editorial Header */}
      <Header currentPath={currentPath} />

      {/* Main Container Stage */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {renderContent()}
      </main>

      {/* Dynamic Footer with Backlinks */}
      <Footer />
    </div>
  );
}
