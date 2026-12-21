import axios from 'axios';

// Au premier chargement, le serveur a déjà écrit les bonnes balises dans <head>.
// Ensuite, à chaque changement de page dans le site, on les demande à /api/seo :
// titres et descriptions sont ainsi définis à un seul endroit (backend/src/seo/pages.js).
const servedPath = document.querySelector('link[rel="canonical"]') ? window.location.pathname : null;
let current = { path: servedPath, fromServer: true };

const fallbackTitle = (title) => (title ? `${title.replace(/ — MIA DREAMS$/, '')} | Mia Dreams & Co` : 'Mia Dreams & Co');

function setTag(selector, tag, attrs) {
    let el = document.head.querySelector(selector);
    if (!attrs) { el?.remove(); return; }
    if (!el) el = document.head.appendChild(document.createElement(tag));
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

export function applySeo(path, title) {
    if (current.path === path) {
        // Même page dont le titre se précise après chargement (panier, commande, recherche…)
        if (!current.fromServer) document.title = fallbackTitle(title);
        return;
    }
    const mine = current = { path, fromServer: false };
    document.title = fallbackTitle(title);
    document.head.querySelector('script[type="application/ld+json"]')?.remove(); // décrivait la page précédente

    axios.get('/api/seo', { params: { path } }).then(({ data }) => {
        if (current !== mine) return; // l'utilisateur a déjà changé de page
        const ok = !data.noindex && data.title;
        if (ok) { mine.fromServer = true; document.title = data.title; }
        setTag('meta[name="robots"]', 'meta', data.noindex && { name: 'robots', content: 'noindex' });
        setTag('meta[name="description"]', 'meta', ok && { name: 'description', content: data.description });
        setTag('link[rel="canonical"]', 'link', ok && { rel: 'canonical', href: data.canonical });
        setTag('meta[property="og:title"]', 'meta', ok && { property: 'og:title', content: data.title });
        setTag('meta[property="og:description"]', 'meta', ok && { property: 'og:description', content: data.description });
        setTag('meta[property="og:url"]', 'meta', ok && { property: 'og:url', content: data.canonical });
        setTag('meta[property="og:image"]', 'meta', ok && { property: 'og:image', content: data.image });
    }).catch(() => {});
}
