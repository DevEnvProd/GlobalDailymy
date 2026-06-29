import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { articles, categories } from "./src/data";

async function startServer() {
  const app = express();
  const PORT = 3000;
  const isProd = process.env.NODE_ENV === "production";

  // API - Get all categories
  app.get("/api/categories", (req, res) => {
    res.json(categories);
  });

  // API - Get all articles with optional category filter
  app.get("/api/articles", (req, res) => {
    const categorySlug = req.query.category as string;
    if (categorySlug) {
      const filtered = articles.filter(a => a.category === categorySlug);
      res.json(filtered);
    } else {
      res.json(articles);
    }
  });

  // API - Get article by slug
  app.get("/api/articles/:slug", (req, res) => {
    const article = articles.find(a => a.slug === req.params.slug);
    if (article) {
      res.json(article);
    } else {
      res.status(404).json({ error: "Article not found" });
    }
  });

  // Dynamic Sitemap XML
  app.get("/sitemap.xml", (req, res) => {
    const appUrl = (process.env.APP_URL || `http://${req.headers.host}`).replace(/\/$/, "");
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // 1. Home page
    xml += `  <url>\n`;
    xml += `    <loc>${appUrl}/</loc>\n`;
    xml += `    <lastmod>2026-06-29</lastmod>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>1.0</priority>\n`;
    xml += `  </url>\n`;

    // 2. Category pages (using flat URLs)
    categories.forEach(cat => {
      xml += `  <url>\n`;
      xml += `    <loc>${appUrl}/${cat.slug}</loc>\n`;
      xml += `    <lastmod>2026-06-29</lastmod>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.8</priority>\n`;
      xml += `  </url>\n`;
    });

    // 3. Article pages (using flat URLs)
    articles.forEach(art => {
      xml += `  <url>\n`;
      xml += `    <loc>${appUrl}/${art.slug}</loc>\n`;
      xml += `    <lastmod>${art.date}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.7</priority>\n`;
      xml += `  </url>\n`;
    });

    xml += `</urlset>`;

    res.header("Content-Type", "application/xml");
    res.status(200).send(xml);
  });

  // Robots.txt
  app.get("/robots.txt", (req, res) => {
    const appUrl = (process.env.APP_URL || `http://${req.headers.host}`).replace(/\/$/, "");
    const content = `User-agent: *\nAllow: /\n\nSitemap: ${appUrl}/sitemap.xml\n`;
    res.header("Content-Type", "text/plain");
    res.status(200).send(content);
  });

  // Helper for server-side meta tags injection
  const injectMetaTags = (
    html: string,
    title: string,
    description: string,
    keywords: string,
    canonicalUrl: string,
    imageUrl: string = "",
    jsonLdString: string = ""
  ) => {
    const safeTitle = title.replace(/"/g, "&quot;");
    const safeDesc = description.replace(/"/g, "&quot;");
    const safeKeywords = keywords.replace(/"/g, "&quot;");

    let metaTags = `
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />
    <meta name="keywords" content="${safeKeywords}" />
    <link rel="canonical" href="${canonicalUrl}" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    ${imageUrl ? `<meta property="og:image" content="${imageUrl}" />` : ""}
    <meta property="og:site_name" content="The Global Daily" />

    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:url" content="${canonicalUrl}" />
    <meta property="twitter:title" content="${safeTitle}" />
    <meta property="twitter:description" content="${safeDesc}" />
    ${imageUrl ? `<meta property="twitter:image" content="${imageUrl}" />` : ""}
    
    <!-- Search Engines Indexation -->
    <meta name="robots" content="index, follow" />
    `;

    if (jsonLdString) {
      metaTags += `\n    <script type="application/ld+json">\n${jsonLdString}\n    </script>`;
    }

    // Strip out any pre-existing title
    let cleanHtml = html.replace(/<title>[^]*?<\/title>/gi, "");
    // Strip any pre-existing meta description/keywords to avoid duplicates
    cleanHtml = cleanHtml.replace(/<meta name="description"[^>]*>/gi, "");
    cleanHtml = cleanHtml.replace(/<meta name="keywords"[^>]*>/gi, "");

    // Inject before the end of the head tag
    cleanHtml = cleanHtml.replace("</head>", `${metaTags}\n</head>`);
    return cleanHtml;
  };

  // Serve static assets in production, otherwise hook Vite dev server
  let vite: any;
  if (!isProd) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files from dist/client
    app.use(express.static(path.join(process.cwd(), "dist")));
  }

  // Handle SPA routing and inject SEO metadata
  app.get("*", async (req, res, next) => {
    const url = req.originalUrl;
    const appUrl = (process.env.APP_URL || `http://${req.headers.host}`).replace(/\/$/, "");

    try {
      let templateFile = isProd
        ? path.join(process.cwd(), "dist/index.html")
        : path.join(process.cwd(), "index.html");

      if (!fs.existsSync(templateFile)) {
        return res.status(404).send("Index template not found. Please build the application.");
      }

      let template = fs.readFileSync(templateFile, "utf-8");

      // Set default general SEO
      let title = "The Global Daily - Real-time Global News & Entertainment Hub";
      let description = "Stay ahead of global trends with in-depth reports, technology developments, business analysis, lifestyle, and a dedicated gaming and entertainment directory.";
      let keywords = "Global News, Technology Trends, Business News, Sports tactics, Lifestyle, Entertainment reviews, Winbox Gaming";
      let canonicalUrl = `${appUrl}${url}`;
      let imageUrl = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80";
      let jsonLd = "";

      // Customize metadata depending on route
      const cleanPath = url.substring(1).replace(/\/$/, "").split("?")[0];
      
      const category = categories.find(c => c.slug === cleanPath);
      const article = articles.find(a => a.slug === cleanPath);

      if (category) {
        title = `${category.name} - News Portal & Entertainment Hub`;
        description = category.description;
        keywords = `${category.name}, news, global news, ${category.name} category`;
        canonicalUrl = `${appUrl}/${category.slug}`;

        jsonLd = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": `${category.name} Section`,
          "url": canonicalUrl,
          "description": description,
          "publisher": {
            "@type": "NewsMediaOrganization",
            "name": "The Global Daily",
            "url": appUrl
          }
        });
      } else if (article) {
        title = `${article.metaTitle} | News Portal`;
        description = article.metaDescription;
        keywords = article.metaKeywords;
        imageUrl = article.coverImage;
        canonicalUrl = `${appUrl}/${article.slug}`;

        jsonLd = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          "headline": article.title,
          "image": [imageUrl],
          "datePublished": `${article.date}T08:00:00+08:00`,
          "dateModified": `${article.date}T08:00:00+08:00`,
          "author": {
            "@type": "Person",
            "name": article.author
          },
          "publisher": {
            "@type": "NewsMediaOrganization",
            "name": "The Global Daily",
            "url": appUrl,
            "logo": {
              "@type": "ImageObject",
              "url": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=120&q=80"
            }
          },
          "description": description
        });
      } else if (url.startsWith("/category/")) {
        const categorySlug = url.split("/category/")[1]?.split("?")[0];
        const legacyCategory = categories.find(c => c.slug === categorySlug);
        if (legacyCategory) {
          title = `${legacyCategory.name} - News Portal & Entertainment Hub`;
          description = legacyCategory.description;
          keywords = `${legacyCategory.name}, news, global news, ${legacyCategory.name} category`;
          canonicalUrl = `${appUrl}/${legacyCategory.slug}`;
        }
      } else if (url.startsWith("/article/")) {
        const articleSlug = url.split("/article/")[1]?.split("?")[0];
        const legacyArticle = articles.find(a => a.slug === articleSlug);
        if (legacyArticle) {
          title = `${legacyArticle.metaTitle} | News Portal`;
          description = legacyArticle.metaDescription;
          keywords = legacyArticle.metaKeywords;
          imageUrl = legacyArticle.coverImage;
          canonicalUrl = `${appUrl}/${legacyArticle.slug}`;
        }
      } else if (cleanPath === "" || cleanPath === "index.html") {
        jsonLd = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NewsMediaOrganization",
          "name": "The Global Daily",
          "url": `${appUrl}/`,
          "logo": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=120&q=80",
          "description": description,
          "sameAs": [
            "https://winbox666.com",
            "https://winbox666.online"
          ]
        });
      }

      // If in development mode, process HTML via Vite to support fast loading
      if (!isProd && vite) {
        template = await vite.transformIndexHtml(url, template);
      }

      const htmlWithMeta = injectMetaTags(template, title, description, keywords, canonicalUrl, imageUrl, jsonLd);
      res.status(200).set({ "Content-Type": "text/html" }).end(htmlWithMeta);
    } catch (e) {
      if (!isProd && vite) {
        vite.ssrFixStacktrace(e);
      }
      next(e);
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running in ${isProd ? "production" : "development"} mode on http://0.0.0.0:${PORT}`);
  });
}

startServer();
