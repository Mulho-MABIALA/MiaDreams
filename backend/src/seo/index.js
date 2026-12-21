'use strict';

/**
 * Référencement : complète index.html côté serveur avant de l'envoyer.
 *   <head>  titre, description, adresse canonique, aperçu WhatsApp/Facebook, données structurées
 *   #root   le texte de la page, lisible sans JavaScript (React le remplace à son démarrage)
 * + /sitemap.xml (déclaré dans public/robots.txt) et /api/seo (mêmes titres lors de la navigation dans le site).
 */
const fs   = require('fs');
const path = require('path');
const { resolvePage, siteInfo, sitemapEntries, brandHref, dbReady, SITE_NAME, a, esc, p } = require('./pages');

const SITE_URL = (process.env.SITE_URL || 'https://mia-dreams.com').replace(/\/+$/, '');
const DEFAULT_IMAGE = '/img/og-share.jpg'; // 1200×630, < 300 Ko (WhatsApp ignore les images trop lourdes)
const DEFAULT_ADDRESS = "Cité Promogim, Bingerville, Abidjan, Côte d'Ivoire";
const DEFAULT_EMAIL = 'contact@mia-dreams.com';
const DEFAULT_PHONE = '+225 07 77 27 45 60';
const HEAD_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT = '<div id="root"></div>';

const abs = (u) => (/^https?:\/\//.test(u) ? u : SITE_URL + encodeURI(u));

/** Image de partage : JPEG 1200×630 via Cloudinary quand c'est possible. */
function shareImage(img) {
    if (!img) return { url: abs(DEFAULT_IMAGE), sized: true };
    if (img.includes('res.cloudinary.com') && img.includes('/upload/')) {
        return { url: img.replace('/upload/', '/upload/c_fill,g_auto,w_1200,h_630,q_auto,f_jpg/'), sized: true };
    }
    return { url: abs(/^(https?:|\/)/.test(img) ? img : `/uploads/${img}`), sized: false };
}

const fullTitle = (page) => (page.rawTitle ? page.title : `${page.title} | ${SITE_NAME}`);

function structuredData(page, { company, social }, image, url) {
    const orgId = `${SITE_URL}/#organization`;
    const graph = [{
        '@type': ['Organization', 'ClothingStore'], '@id': orgId, name: SITE_NAME, url: `${SITE_URL}/`,
        logo: abs('/img/logo_MIA.png'), image: abs(DEFAULT_IMAGE),
        description: 'Maison de mode africaine née à Paris en 2011. De la fibre à la cliente, nous accompagnons la filière mode africaine.',
        foundingDate: '2011', foundingLocation: 'Paris, France',
        email: company.email || DEFAULT_EMAIL, telephone: company.phone || DEFAULT_PHONE,
        address: { '@type': 'PostalAddress', streetAddress: (company.address || DEFAULT_ADDRESS).replace(/\s*\n\s*/g, ', '), addressLocality: 'Bingerville', addressRegion: 'Abidjan', addressCountry: 'CI' },
        openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
        currenciesAccepted: 'XOF',
        sameAs: social.map(s => s.url).filter(u => /^https?:\/\//.test(u || '')),
    }];
    if (page.product) {
        const x = page.product;
        graph.push({
            '@type': 'Product', name: x.name, description: page.description, url,
            image: [x.image, ...(x.images || [])].filter(Boolean).map(i => shareImage(i).url), sku: String(x._id),
            ...(x.category ? { category: x.category } : {}), brand: { '@type': 'Brand', name: 'Mia Dreams' },
            offers: {
                '@type': 'Offer', url, price: x.price, priceCurrency: 'XOF', seller: { '@id': orgId },
                availability: `https://schema.org/${x.stock > 0 ? 'InStock' : 'OutOfStock'}`,
            },
        });
    }
    if (page.post) {
        const x = page.post;
        graph.push({
            '@type': 'BlogPosting', headline: x.title, description: page.description, image, url, mainEntityOfPage: url,
            datePublished: x.published_at || x.createdAt, dateModified: x.updatedAt,
            author: x.author ? { '@type': 'Person', name: x.author } : { '@id': orgId }, publisher: { '@id': orgId },
        });
    }
    if (page.crumbs) {
        graph.push({
            '@type': 'BreadcrumbList',
            itemListElement: [['Accueil', '/'], ...page.crumbs].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(href) })),
        });
    }
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function renderHead(page, site) {
    const title = fullTitle(page);
    if (page.noindex) return `<title>${esc(title)}</title>\n    <meta name="robots" content="noindex" />`;
    const url = abs(page.path);
    const image = shareImage(page.image);
    const meta = (key, name, value) => `<meta ${key}="${name}" content="${esc(value)}" />`;
    return [
        `<title>${esc(title)}</title>`,
        meta('name', 'description', page.description),
        `<link rel="canonical" href="${esc(url)}" />`,
        meta('property', 'og:site_name', SITE_NAME), meta('property', 'og:locale', 'fr_FR'),
        meta('property', 'og:type', page.type || 'website'), meta('property', 'og:title', title),
        meta('property', 'og:description', page.description), meta('property', 'og:url', url),
        meta('property', 'og:image', image.url),
        ...(image.sized ? [meta('property', 'og:image:width', 1200), meta('property', 'og:image:height', 630)] : []),
        ...(page.product ? [meta('property', 'product:price:amount', page.product.price), meta('property', 'product:price:currency', 'XOF')] : []),
        meta('name', 'twitter:card', 'summary_large_image'),
        `<script type="application/ld+json">${structuredData(page, site, image.url, url)}</script>`,
    ].join('\n    ');
}

const NAV = [['/', 'Accueil'], ['/apropos', 'À propos'], ['/boutique', 'Boutique'], ['/programmes', 'Programmes'], ['/impact', 'Notre impact'], ['/blog', 'Blog & Podcast'], ['/catalogues', 'Catalogues'], ['/galerie', 'Galerie'], ['/reservation', 'Réservation'], ['/contact', 'Contact'], ['/confidentialite', 'Confidentialité et mentions légales']];

function renderBody(page, { company, brands }) {
    if (page.isPrivate) return ROOT;
    const links = [...NAV, ...brands.map(b => [brandHref(b), b.name])];
    // #pl : même écran noir que le chargement React, pour que ce texte ne clignote pas.
    // Il s'efface seul après 8 s si le JavaScript tarde, et n'existe pas sans JavaScript.
    return `<div id="root"><noscript><style>#pl{display:none!important}</style></noscript><div id="pl" style="animation-delay:8s"></div>`
        + `<div style="max-width:60rem;margin:0 auto;padding:2rem 1.5rem;color:#ddd;line-height:1.7">`
        + `<nav>${links.map(([href, label]) => a(href, label)).join(' · ')}</nav><main>${page.body}</main>`
        + `<footer>${p('Maison de mode africaine née à Paris en 2011. De la fibre à la cliente, nous accompagnons la filière mode africaine à travers nos collections, nos formations et nos programmes.')}`
        + `${p([company.address || DEFAULT_ADDRESS, company.phone || DEFAULT_PHONE, company.email || DEFAULT_EMAIL].join(' — ').replace(/\s*\n\s*/g, ', '))}</footer></div></div>`;
}

function mountSeo(app, distDir) {
    const indexFile = path.join(distDir, 'index.html');

    app.get('/sitemap.xml', async (req, res) => {
        if (!dbReady()) return res.status(503).set('Retry-After', '120').type('text/plain').send('Base de données indisponible');
        try {
            const urls = (await sitemapEntries()).map(e => `  <url><loc>${esc(abs(e.path))}</loc>`
                + (e.lastmod ? `<lastmod>${new Date(e.lastmod).toISOString().slice(0, 10)}</lastmod>` : '')
                + `<priority>${e.priority}</priority></url>`);
            res.type('application/xml').set('Cache-Control', 'public, max-age=3600')
                .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
        } catch (e) {
            console.error('Sitemap :', e.message);
            res.status(503).type('text/plain').send('Sitemap momentanément indisponible');
        }
    });

    // Ancienne adresse du Fashion Program → une seule page aux yeux de Google
    app.get('/fashionProgram', (req, res) => res.redirect(301, '/programmes/fashion-program'));

    // index: false → la page d'accueil passe aussi par le rendu ci-dessous
    app.use(require('express').static(distDir, { index: false }));

    app.get('*', async (req, res) => {
        res.set('Cache-Control', 'no-cache');
        try {
            const [page, site, html] = await Promise.all([resolvePage(req.path), siteInfo(), fs.promises.readFile(indexFile, 'utf8')]);
            res.status(page.status).type('html').send(html
                .replace(HEAD_BLOCK, () => renderHead(page, site))
                .replace(ROOT, () => renderBody(page, site)));
        } catch (e) {
            console.error('Rendu SEO :', e.message);
            res.sendFile(indexFile); // le site reste utilisable même si le rendu échoue
        }
    });
}

/** GET /api/seo?path=/boutique — balises de la page, pour la navigation interne React. */
async function seoApi(req, res) {
    try {
        const page = await resolvePage(String(req.query.path || '/').slice(0, 500));
        res.set('Cache-Control', 'no-cache').json(page.noindex
            ? { noindex: true }
            : { title: fullTitle(page), description: page.description, canonical: abs(page.path), image: shareImage(page.image).url });
    } catch (e) { res.status(500).json({ message: e.message }); }
}

module.exports = { mountSeo, seoApi, renderHead, renderBody, shareImage };
