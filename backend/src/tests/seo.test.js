const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { plain, truncate, esc, fcfa } = require('../seo/text');
const { resolvePage, PAGES } = require('../seo/pages');
const { renderHead, renderBody, shareImage } = require('../seo');
const { firstName } = require('../utils/publicTestimonial');

const site = { company: {}, social: [], brands: [] };

describe('SEO — textes', () => {
    it('retire le Markdown et le HTML', () => {
        assert.equal(plain('# Kit **Boss Lady**\n- jaune <b>vif</b>'), 'Kit Boss Lady jaune vif');
    });
    it('coupe au mot entier, sous la limite', () => {
        const t = truncate('mot '.repeat(100).trim());
        assert.ok(t.length <= 160 && t.endsWith('mot…'));
    });
    it('formate le prix', () => assert.equal(fcfa(77000), '77 000 FCFA'));
});

describe('SEO — pages', () => {
    it('chaque page a un titre et une description uniques, de bonne longueur', () => {
        const defs = Object.values(PAGES);
        for (const key of ['title', 'description']) assert.equal(new Set(defs.map(d => d[key])).size, defs.length, key);
        for (const d of defs) assert.ok(d.description.length <= 160, `${d.title} : ${d.description.length}`);
    });
    it('normalise les adresses et distingue 404, pages privées et base absente', async () => {
        assert.equal((await resolvePage('/MIADREAMS/')).path, '/miaDreams');
        assert.equal((await resolvePage('/nimporte-quoi')).status, 404);
        assert.equal((await resolvePage('/panier')).noindex, true);
        assert.equal((await resolvePage('/boutique/x')).status, 503);
    });
    it('échappe les contenus et n\'écrit qu\'un seul H1', () => {
        const page = {
            status: 200, path: '/boutique/x', title: '<script>"', description: 'd', type: 'product',
            product: { _id: '1', name: '</script><b>', price: 5, stock: 1 }, body: `<h1>${esc('<x>')}</h1>`,
        };
        const head = renderHead(page, site);
        assert.ok(head.includes('<title>&lt;script&gt;&quot;'));
        const ld = head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
        const product = JSON.parse(ld)['@graph'].find(x => x['@type'] === 'Product');
        assert.equal(product.name, '</script><b>');
        assert.equal(product.offers.priceCurrency, 'XOF');
        assert.equal(renderBody(page, site).match(/<h1/g).length, 1);
    });
    it('prépare une image de partage lisible par WhatsApp', () => {
        assert.match(shareImage('https://res.cloudinary.com/a/image/upload/v1/x.webp').url, /w_1200,h_630.*f_jpg/);
        assert.equal(shareImage(null).url, 'https://mia-dreams.com/img/og-share.jpg');
    });
});

describe('Témoignages publics', () => {
    it('ne garde que le prénom', () => {
        assert.equal(firstName('EVE GOUÉDJI IPO'), 'EVE');
        assert.equal(firstName('Mme Khady Sy'), 'Khady');
    });
});
