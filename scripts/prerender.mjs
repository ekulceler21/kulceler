import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const distDir = path.resolve("dist");
const shell = await readFile(path.join(distDir, "index.html"), "utf8");
const siteUrl = "https://kulceler.com.tr";
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const canonicalUrl = (route) => `${siteUrl}${route === "/" ? "/" : `${route}/`}`;

function withMetadata(html, route, metadata) {
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const canonical = escapeHtml(canonicalUrl(route));
  const image = escapeHtml(metadata.image ?? `${siteUrl}/media/sskulceler.png`);
  const structuredData = metadata.structuredData?.length
    ? `    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": metadata.structuredData }).replace(/</g, "\\u003c")}</script>\n`
    : "";
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${description}" />`)
    .replace("</head>", `    <link rel="canonical" href="${canonical}" />\n` +
      `    <meta property="og:type" content="website" />\n` +
      `    <meta property="og:title" content="${title}" />\n` +
      `    <meta property="og:description" content="${description}" />\n` +
      `    <meta property="og:image" content="${image}" />\n` +
      `    <meta property="og:url" content="${canonical}" />\n` +
      (metadata.noindex ? `    <meta name="robots" content="noindex,follow" />\n` : "") +
      structuredData +
      "  </head>");
}
const app = await createServer({
  configFile: false,
  plugins: [react()],
  resolve: { alias: { "@": path.resolve("src") } },
  server: { middlewareMode: true, hmr: false },
  ssr: { noExternal: ["react-router"] },
  appType: "custom",
});

try {
  const { renderAppAtPath } = await app.ssrLoadModule("/src/entry-server.tsx");
  const staticPaths = [
    "/",
    "/koleksiyon",
    "/arama",
    "/sepet",
    "/odeme",
    "/favoriler",
    "/iletisim",
    "/sss",
    "/hesap",
  ];

  const { publishedProducts } = await app.ssrLoadModule("/src/data/products.ts");
  const { STORE } = await app.ssrLoadModule("/src/data/site.ts");
  const { faqStructuredData } = await app.ssrLoadModule("/src/pages/Editorial.tsx");
  staticPaths.push(...publishedProducts.map((product) => `/urun/${product.slug}`));

  const productByRoute = new Map(publishedProducts.map((product) => [`/urun/${product.slug}`, product]));
  const pageMetadata = {
    "/": { title: "Külçeler Marble | Denizli Kuvars Eviye Üreticisi", description: STORE.brandDescription },
    "/koleksiyon": { title: "Kuvars Eviye Koleksiyonu | Külçeler Marble", description: `${STORE.brandDescription} Ürün modellerini inceleyin.` },
    "/iletisim": { title: "İletişim | Külçeler Marble", description: `${STORE.brandDescription} İletişim bilgilerine ulaşın.` },
    "/sss": { title: "Kuvars Eviye Sık Sorulan Sorular | Külçeler Marble", description: "Mutfak eviyesi ve banyo lavabosu ölçüleri, model seçenekleri ve teklif süreci hakkında yanıtlar." },
  };
  const privateRoutes = new Set(["/arama", "/sepet", "/odeme", "/favoriler", "/hesap"]);
  const business = {
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${siteUrl}/#business`,
    name: "Külçeler Marble",
    url: siteUrl,
    description: STORE.brandDescription,
    telephone: STORE.phoneTel,
    email: STORE.email,
    logo: `${siteUrl}/Kmarble.png`,
    address: { "@type": "PostalAddress", streetAddress: "Zafer, Yavuz Selim Cd. No:4", postalCode: "20020", addressLocality: "Merkezefendi", addressRegion: "Denizli", addressCountry: "TR" },
    sameAs: [STORE.instagramUrl],
  };
  const breadcrumbNames = { "/koleksiyon": "Koleksiyon", "/iletisim": "İletişim", "/sss": "Sık Sorulan Sorular" };

  for (const route of staticPaths) {
    const product = productByRoute.get(route);
    const metadata = product
      ? { title: product.isDemo ? `${product.name} (Örnek) | Külçeler Marble` : `${product.name} Kuvars Eviye | Külçeler Marble`,
          description: product.isDemo ? `${product.name} örnek ürün sayfası. Gerçek ürün bilgileri henüz yayınlanmamıştır.` : product.description,
          image: `${siteUrl}${product.images[0]}`,
          noindex: Boolean(product.isDemo || !product.seoReady) }
      : pageMetadata[route] ?? { title: "Külçeler Marble", description: STORE.brandDescription, noindex: privateRoutes.has(route) };
    const productStructuredData = product ? {
      "@type": "Product",
      "@id": `${siteUrl}${route}#product`,
      name: product.name,
      description: product.description,
      image: product.images.map((imagePath) => `${siteUrl}${imagePath}`),
      sku: product.sku,
      brand: { "@type": "Brand", name: product.attributes?.Marka ?? "Külçeler Marble" },
      category: "Kuvars eviye ve banyo lavabosu",
      url: canonicalUrl(route),
    } : null;
    metadata.structuredData = [
      ...(route === "/" || route === "/iletisim" ? [business] : []),
      ...(productStructuredData ? [productStructuredData] : []),
      ...(breadcrumbNames[route] || product ? [{ "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: product?.name ?? breadcrumbNames[route], item: canonicalUrl(route) },
      ] }] : []),
      ...(route === "/sss" ? [{ "@type": "FAQPage", mainEntity: faqStructuredData }] : []),
    ];
    const html = withMetadata(
      shell.replace('<div id="root"></div>', `<div id="root">${renderAppAtPath(route)}</div>`),
      route,
      metadata,
    );
    const outputPath = route === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.slice(1), "index.html");
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
  }

  const notFound = withMetadata(shell.replace(
    '<div id="root"></div>',
    `<div id="root">${renderAppAtPath("/__not_found__")}</div>`,
  ), "/404", { title: "Sayfa bulunamadı | Külçeler Marble", description: STORE.brandDescription, noindex: true });
  await writeFile(path.join(distDir, "404.html"), notFound);
  const sitemapRoutes = staticPaths.filter((route) => pageMetadata[route] || productByRoute.get(route)?.seoReady === true);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map((route) => `  <url><loc>${escapeHtml(canonicalUrl(route))}</loc></url>`).join("\n")}\n</urlset>\n`;
  await writeFile(path.join(distDir, "sitemap.xml"), sitemap);
  console.log(`Prerendered ${staticPaths.length} routes and a 404 page.`);
} finally {
  await app.close();
}
