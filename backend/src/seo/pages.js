'use strict';

/**
 * Titre, description et texte de chaque page publique, pour les robots
 * (Google, WhatsApp, Facebook, outils d'IA) qui n'exécutent pas le JavaScript.
 * Le contenu vient de la base : ce que l'admin modifie se retrouve ici.
 */
const mongoose    = require('mongoose');
const Section     = require('../models/Section');
const Product     = require('../models/Product');
const Post        = require('../models/Post');
const Podcast     = require('../models/Podcast');
const Programme   = require('../models/Programme');
const Brand       = require('../models/Brand');
const Collection  = require('../models/Collection');
const Catalogue   = require('../models/Catalogue');
const Partner     = require('../models/Partner');
const Testimonial = require('../models/Testimonial');
const CompanyInfo = require('../models/CompanyInfo');
const SocialMedia = require('../models/SocialMedia');
const { publicTestimonial } = require('../utils/publicTestimonial');
const { esc, plain, truncate, fcfa } = require('./text');

let HOME = { stats: [], formations: [], piliers: [] };
try { HOME = require('../../../frontend/src/content/home.json'); }
catch (e) { console.error('SEO : textes de l\'accueil introuvables —', e.message); }

const SITE_NAME = 'Mia Dreams & Co';
const ACTIVE = { is_active: { $ne: false } };
const PUBLISHED = { is_published: { $ne: false } };

// ── Petits constructeurs HTML ─────────────────────────────────────────────────
const h1 = (t) => `<h1>${esc(plain(t))}</h1>`;
const h2 = (t) => (t ? `<h2>${esc(plain(t))}</h2>` : '');
const h3 = (t) => (t ? `<h3>${esc(plain(t))}</h3>` : '');
const p  = (t) => String(t || '').split(/\n+/).map(plain).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join('');
const a  = (href, t) => `<a href="${esc(href)}">${esc(plain(t))}</a>`;
const ul = (items) => (items.length ? `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>` : '');
const block = (s) => h2(s.title || s.subtitle) + p(s.content);

const sections = (page) => Section.find({ page, ...ACTIVE }).sort({ order: 1, createdAt: 1 }).lean();
const ofType = (list, type) => list.filter(s => s.type === type);
const stats = (list) => ul(list.map(s => esc(plain(`${s.subtitle} — ${s.title}`))));
const productItem = (x) => `${a(`/boutique/${x.slug}`, x.name)} — ${fcfa(x.price)}`;
const brandHref = (b) => (b.href || `/marque/${b.slug}`).replace('/fashionProgram', '/programmes/fashion-program');

// ── Pages ─────────────────────────────────────────────────────────────────────
// Chaque page : title, description, body() → HTML ; `priority` la fait entrer au sitemap.
const PAGES = {
    '/': {
        title: 'Mia Dreams & Co – Hub de la mode africaine, de la fibre à la cliente | Abidjan',
        rawTitle: true, priority: 1,
        description: 'Maison de mode africaine née à Paris en 2011, basée à Abidjan : collections, formation des artisans et accompagnement des créateurs de mode.',
        async body() {
            const [s, featured, testimonials, partners] = await Promise.all([
                sections('home'),
                Product.find({ ...ACTIVE, is_featured: true }).sort({ order: 1, createdAt: -1 }).limit(8).lean(),
                Testimonial.find({ is_active: true }).sort('order').lean(),
                Partner.find(ACTIVE).sort('order').lean(),
            ]);
            const slides = ofType(s, 'hero_slide');
            const homeStats = ofType(s, 'home_stat');
            return [
                h1(slides[0]?.title || SITE_NAME), p(slides[0]?.content),
                ...slides.slice(1).map(block),
                ...ofType(s, 'intro').map(block), stats(homeStats.length ? homeStats : HOME.stats),
                ...ofType(s, 'tagline').map(x => p(x.content)),
                h2('Notre écosystème, de la fibre à la cliente'),
                ...ofType(s, 'univers').map(u => `<h3>${a((u.cta_href || '/').replace('/fashionProgram', '/programmes/fashion-program'), u.title)}</h3>${p(u.content)}`),
                h2('Nos programmes de formation'), p(HOME.formationsIntro),
                ...HOME.formations.map(f => `<h3>${a(`/programmes/${f.slug}`, f.title)}</h3>${p(f.desc)}`),
                h2("Nos piliers d'action"), p(HOME.piliersIntro),
                ...HOME.piliers.map(x => h3(x.title) + p(x.text) + p(`Chiffre clé : ${x.key}`)),
                featured.length ? h2('Nos offres du moment') + ul(featured.map(productItem)) : '',
                ...ofType(s, 'personal_branding').map(block),
                ...ofType(s, 'ethical_fashion').map(block),
                ...ofType(s, 'blog_banner').map(block),
                partners.length ? h2('Ils nous font confiance') + ul(partners.map(x => esc(x.name))) : '',
                testimonials.length ? h2('Témoignages clients') : '',
                ...testimonials.map(publicTestimonial).map(x => `<blockquote>${p(x.content)}<footer>${esc([x.name, x.role].filter(Boolean).join(', '))}</footer></blockquote>`),
            ].join('');
        },
    },
    '/apropos': {
        title: 'À propos : notre histoire depuis 2011', priority: 0.8,
        description: 'De Paris à Dakar puis Abidjan : l\'histoire de Mia Dreams & Co, sa fondatrice, ses valeurs et les étapes clés de la maison depuis 2011.',
        async body() {
            const s = await sections('apropos');
            const group = (title, type) => {
                const list = ofType(s, type);
                return list.length ? h2(title) + list.map(x => h3([x.subtitle, x.title].filter(Boolean).join(' — ')) + p(x.content)).join('') : '';
            };
            return [
                h1('À propos'),
                ...ofType(s, 'histoire').map(x => h2('Notre histoire') + p(x.content)), stats(ofType(s, 'stat')),
                group('Les étapes', 'frise'), ...ofType(s, 'fondatrice').map(x => h2(x.title || 'La fondatrice') + p(x.content)),
                group('Ses compétences', 'competence'), group('Ses engagements', 'engagement'),
                group('Nos reconnaissances', 'reconnaissance'), group('Nos valeurs', 'valeur'),
            ].join('');
        },
    },
    '/impact': {
        title: 'Notre impact : mode responsable et formation', priority: 0.7,
        description: 'Mission, chiffres clés et engagements de Mia Dreams & Co pour une mode africaine responsable, créatrice d\'emplois et respectueuse des savoir-faire.',
        async body() {
            const s = await sections('impact');
            return h1('Notre impact') + ofType(s, 'impact_mvv').map(block).join('')
                + stats(ofType(s, 'impact_stat')) + ofType(s, 'impact_engagement').map(block).join('');
        },
    },
    '/boutique': {
        title: 'Boutique : vêtements et accessoires africains', priority: 0.9,
        description: 'Achetez en ligne les créations Mia Dreams : robes, ensembles et accessoires de mode africaine. Paiement Mobile Money ou carte, commande WhatsApp.',
        async body() {
            const list = await Product.find(ACTIVE).sort({ is_featured: -1, order: 1, createdAt: -1 }).limit(200).lean();
            return h1('Boutique') + ul(list.map(productItem));
        },
    },
    '/programmes': {
        title: 'Programmes de formation mode et entrepreneuriat', priority: 0.9,
        description: 'Fashion Program, MIA For Startup et accompagnement des créateurs : les formations de Mia Dreams & Co pour les artisans et entrepreneurs de la mode.',
        async body() {
            const list = await Programme.find({ is_active: true }).sort({ order: 1, createdAt: 1 }).lean();
            return h1('Nos programmes') + list.map(x => `<h2>${a(`/programmes/${x.slug}`, x.name)}</h2>${p(x.description)}`).join('');
        },
    },
    '/blog': {
        title: 'Blog et podcast de la mode africaine', priority: 0.7,
        description: 'Articles et podcasts Otentik Mia : mode africaine, personal branding, entrepreneuriat et culture, par la fondatrice de Mia Dreams & Co.',
        async body() {
            const [posts, podcasts] = await Promise.all([
                Post.find(PUBLISHED).sort({ published_at: -1 }).limit(100).lean(),
                Podcast.find(PUBLISHED).sort({ published_at: -1 }).limit(50).lean(),
            ]);
            return h1('Blog & Podcast') + posts.map(x => `<h2>${a(`/blog/${x.slug}`, x.title)}</h2>${p(x.excerpt)}`).join('')
                + podcasts.map(x => h2(x.title) + p(x.description)).join('');
        },
    },
    '/miaDreams':        brandPage('mia-dreams', 'Mia Dreams Brand, ligne de vêtements africains', 'Mia Dreams Brand, notre ligne de vêtements : des collections qui marient artisanat africain et coupes contemporaines, confectionnées à la demande.'),
    '/mprew':            brandPage('mprew', "Ma Petite Robe en Wax, l'application mode wax", 'Ma Petite Robe en Wax (MPREW) : l\'application mobile pour découvrir, personnaliser et commander des tenues en tissu wax.'),
    '/personalBranding': brandPage('personal-branding', 'Personal branding pour dirigeantes', 'Personal branding et conseil en image pour dirigeantes et entrepreneures : une méthode pour affirmer votre style et votre leadership.'),
    '/galerie':     { title: 'Galerie photos de nos créations', priority: 0.5, description: 'Les créations, collections et événements de Mia Dreams & Co en images.', body: async () => h1('Galerie photos') },
    '/catalogues': {
        title: 'Catalogues à télécharger', priority: 0.6,
        description: 'Téléchargez les catalogues Mia Dreams & Co : collections de vêtements, offres de personal branding et programmes de formation.',
        async body() {
            const list = await Catalogue.find(ACTIVE).sort('order').lean();
            return h1('Nos catalogues') + list.map(x => h2(x.name) + p(x.description)).join('');
        },
    },
    '/rapport-activite': { title: "Rapports d'activité", priority: 0.4, description: "Consultez et téléchargez les rapports d'activité de Mia Dreams & Co : programmes menés, résultats et impact sur la filière mode.", body: async () => h1("Rapport d'activité") },
    '/reservation':      { title: 'Prendre rendez-vous', priority: 0.6, description: 'Réservez une consultation avec Mia Dreams & Co à Abidjan : création sur mesure, conseil en image, accompagnement de marque ou formation.', body: async () => h1('Réservation') },
    '/temoignages':      { title: 'Laisser un avis', priority: 0.3, description: 'Vous avez porté nos créations ou suivi un de nos programmes ? Partagez votre expérience avec Mia Dreams & Co.', body: async () => h1('Votre avis') },
    '/contact':          { title: 'Contact et adresse à Abidjan', priority: 0.8, description: 'Contactez Mia Dreams & Co : adresse à Bingerville (Abidjan), téléphone, WhatsApp, e-mail et formulaire de contact.', body: async () => h1('Nous contacter') },
    '/confidentialite': {
        title: 'Confidentialité et mentions légales', priority: 0.2,
        description: 'Éditeur du site, données collectées par nos formulaires, utilisation et droits des utilisateurs de mia-dreams.com.',
        body: async () => h1('Confidentialité et mentions légales') + (await sections('confidentialite')).map(block).join(''),
    },
};

function brandPage(slug, title, description) {
    return {
        title, description, priority: 0.8,
        async load() { return Brand.findOne({ slug, ...ACTIVE }).lean(); },
        body: (brand) => brandBody(brand, title),
        image: (brand) => brand?.image,
    };
}

async function brandBody(brand, fallbackTitle) {
    if (!brand) return h1(fallbackTitle);
    const cols = await Collection.find({ brand: brand._id, ...ACTIVE }).sort('order').lean();
    const products = await Product.find({ collection: { $in: cols.map(c => c._id) }, ...ACTIVE }).sort('order').lean();
    return h1(brand.header_title || brand.name) + p(brand.description)
        + cols.map(c => h2(c.name) + p(c.description)
            + ul(products.filter(x => String(x.collection) === String(c._id)).map(productItem))).join('');
}

// Pages propres à un visiteur : jamais dans Google. Leur titre est géré par React.
const PRIVATE = [
    /^\/panier$/i, /^\/commande(\/(succes|erreur|suivi)(\/[^/]+)?)?$/i, /^\/paiement\/retour$/i,
    /^\/mes-commandes$/i, /^\/recherche$/i, /^\/login$/i, /^\/admin(\/.*)?$/i,
];

// ── Pages à adresse variable ──────────────────────────────────────────────────
async function productPage(slug) {
    const x = await Product.findOne({ slug, is_active: true }).lean();
    if (!x) return null;
    const color = x.colors?.length === 1 ? ` (${x.colors[0]})` : ''; // distingue deux fiches de même nom
    return {
        title: `${x.name}${color} – ${fcfa(x.price)}`,
        description: `${fcfa(x.price)}. ${plain(x.description) || `${x.name}, création Mia Dreams disponible dans notre boutique en ligne.`}`,
        path: `/boutique/${x.slug}`, image: x.image || x.images?.[0], type: 'product', product: x,
        crumbs: [['Boutique', '/boutique'], [x.name, `/boutique/${x.slug}`]],
        body: h1(x.name) + p(`Prix : ${fcfa(x.price)}`) + p(x.stock > 0 ? 'En stock' : 'Épuisé') + p(x.description)
            + (x.sizes?.length ? p(`Tailles : ${x.sizes.join(', ')}`) : '')
            + (x.colors?.length ? p(`Couleurs : ${x.colors.join(', ')}`) : '')
            + `<p>${a('/boutique', 'Voir toute la boutique')}</p>`,
    };
}

async function postPage(slug) {
    const x = await Post.findOne({ slug, ...PUBLISHED }).lean();
    if (!x) return null;
    return {
        title: x.title, description: plain(x.excerpt) || plain(x.content) || `${x.title}, un article du blog Mia Dreams & Co.`,
        path: `/blog/${x.slug}`, image: x.cover_image, type: 'article', post: x,
        crumbs: [['Blog', '/blog'], [x.title, `/blog/${x.slug}`]],
        body: h1(x.title) + p(x.excerpt) + p(x.content) + `<p>${a('/blog', 'Tous les articles')}</p>`,
    };
}

async function programmePage(slug) {
    const x = await Programme.findOne({ slug, is_active: true }).lean();
    if (!x) return null;
    return {
        title: `${x.name}, programme de formation`,
        description: plain(x.description) || `${x.name}, un programme de formation de Mia Dreams & Co.`,
        path: `/programmes/${x.slug}`, image: x.image,
        crumbs: [['Programmes', '/programmes'], [x.name, `/programmes/${x.slug}`]],
        body: h1(x.name) + p(x.description)
            + ul([x.duration && `Durée : ${x.duration}`, x.format && `Format : ${x.format}`, x.price && `Tarif : ${x.price}`].filter(Boolean).map(t => esc(plain(t))))
            + (x.modules || []).map(m => h2(m.title) + p(m.description)).join(''),
    };
}

async function customBrandPage(slug) {
    const x = await Brand.findOne({ slug, ...ACTIVE }).lean();
    if (!x) return null;
    return {
        title: x.name, description: plain(x.description) || `${x.name}, une marque de Mia Dreams & Co.`,
        path: brandHref(x), image: x.image, body: await brandBody(x, x.name),
    };
}

const DYNAMIC = [
    [/^\/boutique\/([^/]+)$/i, productPage, 'Boutique'],
    [/^\/blog\/([^/]+)$/i, postPage, 'Blog'],
    [/^\/programmes\/([^/]+)$/i, programmePage, 'Programme de formation'],
    [/^\/marque\/([^/]+)$/i, customBrandPage, 'Nos marques'],
];

const dbReady = () => mongoose.connection.readyState === 1;
const byLowerPath = new Map(Object.entries(PAGES).map(([path, def]) => [path.toLowerCase(), [path, def]]));
const NOT_FOUND = { status: 404, noindex: true, title: 'Page introuvable', description: "Cette page n'existe pas ou n'existe plus.", body: `${h1('Page introuvable')}<p>${a('/', "Retour à l'accueil")}</p>` };

/** Décrit la page demandée. Ne lève pas d'erreur si la base est indisponible : métadonnées seules. */
async function resolvePage(rawPath) {
    const pathname = rawPath.replace(/\/+$/, '') || '/';

    const known = byLowerPath.get(pathname.toLowerCase());
    if (known) {
        const [path, def] = known;
        const page = { status: 200, path, title: def.title, rawTitle: def.rawTitle, description: def.description, body: h1(def.title) };
        if (dbReady()) {
            const data = def.load ? await def.load() : null;
            page.body = await def.body(data);
            page.image = def.image?.(data);
        }
        return page;
    }

    if (PRIVATE.some(re => re.test(pathname))) return { status: 200, noindex: true, isPrivate: true, title: SITE_NAME, rawTitle: true, description: '', body: '' };

    for (const [re, build, fallback] of DYNAMIC) {
        const m = pathname.match(re);
        if (!m) continue;
        if (!dbReady()) return { status: 503, noindex: true, title: fallback, description: '', body: h1(fallback) };
        let slug;
        try { slug = decodeURIComponent(m[1]); } catch (_) { return NOT_FOUND; }
        const page = await build(slug);
        return page ? { status: 200, ...page, description: truncate(page.description) } : NOT_FOUND;
    }
    return NOT_FOUND;
}

/** Coordonnées, réseaux et menu : communs à toutes les pages. */
async function siteInfo() {
    if (!dbReady()) return { company: {}, social: [], brands: [] };
    const [company, social, brands] = await Promise.all([
        CompanyInfo.findOne().lean(), SocialMedia.find({ is_active: true }).sort('order').lean(), Brand.find(ACTIVE).sort('order').lean(),
    ]);
    return { company: company || {}, social, brands };
}

/** Toutes les adresses à déclarer à Google. */
async function sitemapEntries() {
    const pick = 'slug updatedAt';
    const [products, posts, programmes, brands] = await Promise.all([
        Product.find({ is_active: true, slug: { $exists: true } }).select(pick).lean(),
        Post.find(PUBLISHED).select(pick).lean(),
        Programme.find({ is_active: true }).select(pick).lean(),
        Brand.find({ ...ACTIVE, href: { $in: [null, ''] } }).select(pick).lean(),
    ]);
    const map = (prefix, priority) => (x) => ({ path: `${prefix}/${x.slug}`, lastmod: x.updatedAt, priority });
    return [
        ...Object.entries(PAGES).map(([path, d]) => ({ path, priority: d.priority })),
        ...products.map(map('/boutique', 0.8)), ...programmes.map(map('/programmes', 0.8)),
        ...posts.map(map('/blog', 0.6)), ...brands.map(map('/marque', 0.6)),
    ];
}

module.exports = { resolvePage, siteInfo, sitemapEntries, brandHref, dbReady, SITE_NAME, PAGES, a, esc, p };
