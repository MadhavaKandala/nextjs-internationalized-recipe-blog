const fs = require('fs');
const path = require('path');

// Mock data to match what's in cms.js
const recipes = [
    { slug: 'classic-spanish-paella' },
    { slug: 'french-onion-soup' }
];

const locales = ['en', 'es', 'fr'];
const DOMAIN = 'https://recipe-blog-gpp.vercel.app'; // Placeholder domain

async function generateSitemap() {
    const staticPages = ['', 'recipes'];

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Add static pages for all locales
    staticPages.forEach(page => {
        locales.forEach(locale => {
            const url = `${DOMAIN}/${locale}${page ? `/${page}` : ''}`;
            xml += `
  <url>
    <loc>${url}</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;
        });
    });

    // Add recipe pages for all locales
    recipes.forEach(recipe => {
        locales.forEach(locale => {
            const url = `${DOMAIN}/${locale}/recipes/${recipe.slug}`;
            xml += `
  <url>
    <loc>${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
        });
    });

    xml += `
</urlset>`;

    fs.writeFileSync(path.join(__dirname, '../public/sitemap.xml'), xml);
    console.log('Sitemap generated successfully!');
}

generateSitemap();
