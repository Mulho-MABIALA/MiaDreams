/**
 * Pré-remplit la collection Section avec tout le contenu codé en dur côté client.
 * Idempotent : chaque groupe n'est inséré que si aucun document de ce (page, type)
 * n'existe déjà en base.
 */
const Section = require('./models/Section');

// ─── HOME ─────────────────────────────────────────────────────────────────────

const HOME_HERO_SLIDES = [
    {
        page: 'home', type: 'hero_slide', order: 1, is_active: true,
        subtitle:  'Maison de mode africaine',
        title:     'RÉVOLUTION',
        content:   "L'artisanat est au cœur de notre métier.",
        cta_label: 'DÉCOUVRIR',
        cta_href:  '/miaDreams',
        image:     '/img/index/home-image1.jpg',
    },
    {
        page: 'home', type: 'hero_slide', order: 2, is_active: true,
        subtitle:  'Nos collections',
        title:     'MIA DREAMS',
        content:   'Notre ligne de vêtements — élégance africaine contemporaine.',
        cta_label: 'EXPLORER',
        cta_href:  '/miaDreams',
        image:     '/img/index/home-image2.jpg',
    },
    {
        page: 'home', type: 'hero_slide', order: 3, is_active: true,
        subtitle:  'Nouveau',
        title:     'PERSONAL BRANDING',
        content:   'Développez votre style, affirmez votre leadership.',
        cta_label: "DÉCOUVRIR L'OFFRE",
        cta_href:  '/personalBranding',
        image:     '/img/index/home-image5.jpg',
    },
];

const HOME_INTRO = [
    {
        page: 'home', type: 'intro', order: 1, is_active: true,
        title:     "Notre startup diffuse l'ensemble de la richesse culturelle du continent africain",
        content:   "Au-delà d'une simple entreprise ou d'une marque de vêtements, nous incarnons un univers contemporain de la mode africaine. Notre savoir-faire dans l'industrie textile du continent est empreint de valeurs vertueuses, tout en embrassant l'innovation numérique. Plaçant l'humain au cœur de notre métier, nous faisons de chaque création une expression de notre engagement envers l'excellence et l'authenticité.",
        cta_label: 'NOTRE HISTOIRE',
        cta_href:  '/apropos',
        video_url: 'https://www.youtube.com/embed/sTfEIkU309s',
    },
];

const HOME_TAGLINE = [
    {
        page: 'home', type: 'tagline', order: 1, is_active: true,
        content: "Plus qu'une entreprise, un univers authentique aux inspirations africaines et contemporaines.",
    },
];

const HOME_UNIVERS = [
    {
        page: 'home', type: 'univers', order: 1, is_active: true,
        subtitle: '01',
        title:    'Mia Dreams Brand',
        content:  'Notre ligne de vêtements',
        cta_href: '/miaDreams',
        image:    '/img/index/home-image2.jpg',
    },
    {
        page: 'home', type: 'univers', order: 2, is_active: true,
        subtitle: '02',
        title:    'Ma Petite Robe En Wax',
        content:  'Notre application mobile',
        cta_href: '/mprew',
        image:    '/img/index/home-image3.jpg',
    },
    {
        page: 'home', type: 'univers', order: 3, is_active: true,
        subtitle: '03',
        title:    'Fashion Program',
        content:  'Notre programme de formation',
        cta_href: '/programmes/fashion-program',
        image:    '/img/index/home-image4.jpg',
    },
];

const HOME_PERSONAL_BRANDING = [
    {
        page: 'home', type: 'personal_branding', order: 1, is_active: true,
        subtitle:  'Nouveau',
        title:     'OFFRE EN PERSONAL BRANDING',
        content:   "Une méthode et un accompagnement uniques au service de votre leadership, qui vous font gagner du temps. Nous allons vous aider à développer votre propre style, dans une démarche bienveillante.",
        cta_label: 'DÉCOUVRIR NOTRE OFFRE',
        cta_href:  '/personalBranding',
        image:     '/img/index/home-image5.jpg',
    },
];

const HOME_ETHICAL_FASHION = [
    {
        page: 'home', type: 'ethical_fashion', order: 1, is_active: true,
        subtitle:  'Engagement',
        title:     'ETHICAL FASHION',
        content:   "Chez Mia Dreams and Co, notre engagement envers une mode éthique et responsable est au cœur de notre identité. Nous croyons fermement que la mode peut être une force positive pour les communautés africaines.",
        cta_label: 'NOS ENGAGEMENTS →',
        cta_href:  '/impact',
        image:     '/img/index/home-image6.jpg',
    },
];

const HOME_BLOG_BANNER = [
    {
        page: 'home', type: 'blog_banner', order: 1, is_active: true,
        subtitle:  'Nos derniers articles',
        title:     'BLOG & PODCAST',
        content:   "Bienvenue dans l'univers d'OTENTIK MIA — mode, personal branding, entrepreneuriat & culture africaine.",
        cta_label: 'DÉCOUVRIR',
        cta_href:  '/blog',
        image:     '/img/index/home-image7.webp',
    },
];

// ─── À PROPOS ─────────────────────────────────────────────────────────────────

const APROPOS_HISTOIRE = [
    {
        page: 'apropos', type: 'histoire', order: 1, is_active: true,
        subtitle: 'Depuis 2011',
        title:    'NOTRE HISTOIRE',
        content:  "MIA DREAMS & CO est une maison de mode africaine née à Paris en 2011, développée à Dakar et aujourd'hui installée à Abidjan.\n\nDe la fibre à la cliente, nous accompagnons la filière mode africaine à travers nos collections, nos formations et nos programmes.",
    },
];

const CHIFFRES_CLES = [
    { subtitle: '2011',   title: 'Née à Paris' },
    { subtitle: '3 pays', title: "France, Sénégal, Côte d'Ivoire" },
    { subtitle: '160+',   title: 'Personnes formées et accompagnées' },
    { subtitle: '15+',    title: 'Partenaires institutionnels' },
];
const APROPOS_STATS = CHIFFRES_CLES.map((s, i) => ({ page: 'apropos', type: 'stat',      order: i + 1, is_active: true, ...s }));
const HOME_STATS    = CHIFFRES_CLES.map((s, i) => ({ page: 'home',    type: 'home_stat', order: i + 1, is_active: true, ...s }));

// Frise « Notre histoire » — étapes du cahier des charges du 19/12/2026.
// Photos et textes détaillés à compléter dans Admin → Pages Dynamiques → À Propos.
const APROPOS_FRISE = [
    ['Paris',     'Les débuts',                       'UFAPES et Miss African Beauty.'],
    ['2011',      'Lancement de Mia Dreams',          'Premières créations, confectionnées au Bénin.'],
    ['2013',      'Atelier de confection à Dakar',    ''],
    ['2015',      "Boutique Mia Dreams à la Goutte d'Or", 'Diplôme ESS, Cigales, prix ESSEC Fashion Show.'],
    ['2016',      'Prix du Jeune Manager Africain',   ''],
    ['Dakar',     'Incubation au CTIC Dakar',         'Ma Petite Robe en Wax (VivaTech).'],
    ['Afrique',   'Rayonnement international',        'Création Africa au Nigeria, CANEX en Égypte, Femmpact au Maroc, Open Startup en Tunisie.'],
    ['2023',      'Fashion Program',                  'Programme Réussir au Sénégal (GIZ), Design Ton Bubu (British Council), formation So Fatoo.'],
    ['2023',      'Installation à Abidjan',           'FEPAA et Galerie Kuumba.'],
    ['2024',      'PACAO-Sénégal',                    ''],
    ['2025',      'MIA For Startup',                  ''],
    ['2026',      'Le hub « de la fibre à la cliente »', ''],
].map(([subtitle, title, content], i) => ({ page: 'apropos', type: 'frise', order: i + 1, is_active: true, subtitle, title, content }));

// ─── CONFIDENTIALITÉ ET MENTIONS LÉGALES ──────────────────────────────────────
// Modifiable dans Admin → Pages Dynamiques → Confidentialité.
// Siège social selon le RCCM ; Bingerville est l'adresse d'accueil affichée sur le reste du site.
const EDITEUR = "Le site mia-dreams.com est édité par MIA DREAMS And CO, SARLU au capital de 1 000 000 F CFA.\nRCCM : CI-ABJ-03-2025-B13-10374\nSiège social : Cocody Riviera Palmeraie, lot 2157, îlot 124, 08 BP 327 Abidjan 08, Côte d'Ivoire\nAdresse d'accueil : Cité Promogim, Bingerville, Abidjan, Côte d'Ivoire\nContact : contact@mia-dreams.com — +225 07 77 27 45 60";
// Première version du bloc : remplacée au démarrage si elle n'a pas été modifiée dans l'administration.
const EDITEUR_V1 = "Le site mia-dreams.com est édité par Mia Dreams & Co, Cité Promogim, Bingerville, Abidjan, Côte d'Ivoire.\nContact : contact@mia-dreams.com — +225 07 77 27 45 60.";
const DONNEES = "Vos données servent à répondre à vos demandes, traiter vos commandes et inscriptions et organiser vos rendez-vous. Votre e-mail est ajouté à la liste de la newsletter seulement si vous vous y inscrivez ou cochez la case prévue dans nos formulaires. Vos données ne sont pas vendues.";
const DONNEES_V1 = "Vos données servent à répondre à vos demandes, traiter vos commandes et inscriptions, organiser vos rendez-vous et vous envoyer notre newsletter. L'e-mail indiqué dans nos formulaires de contact, de réservation, de commande et de téléchargement peut être ajouté à la liste de la newsletter. Vos données ne sont pas vendues.";
const LEGAL_BLOCS = [
    ['Éditeur du site', EDITEUR],
    ['Données que nous collectons', "Nous collectons uniquement les informations que vous saisissez dans nos formulaires :\n• Contact et réservation : nom, e-mail, téléphone et message.\n• Newsletter : e-mail.\n• Téléchargement de catalogues ou de rapports : e-mail et, selon le formulaire, nom, prénom, WhatsApp, ville, pays, profession et motif.\n• Témoignages : nom, rôle, entreprise, note et texte. Seuls votre prénom, votre rôle, votre note et votre texte sont publiés, après validation.\n• Commandes : coordonnées, adresse de livraison et contenu de la commande.\n• Inscriptions aux programmes : nom, e-mail, téléphone et message."],
    ['Utilisation de vos données', DONNEES],
    ['Paiement en ligne', "Les paiements en ligne sont réalisés sur la page sécurisée de notre prestataire de paiement. Le site n'enregistre pas vos numéros de carte bancaire."],
    ['Cookies et stockage local', "Le site ne dépose aucun cookie publicitaire ni de mesure d'audience. Il conserve seulement sur votre appareil des informations techniques : le contenu de votre panier, la session d'administration et la fermeture de la fenêtre newsletter. La carte Google Maps et les vidéos YouTube intégrées à certaines pages sont fournies par Google, qui applique ses propres règles."],
    ['Vos droits', "Vous pouvez demander l'accès à vos données, leur rectification ou leur suppression, et vous désinscrire de la newsletter à tout moment, en écrivant à contact@mia-dreams.com."],
].map(([title, content], i) => ({ page: 'confidentialite', type: 'legal', order: i + 1, is_active: true, title, content }));

const APROPOS_VALEURS = [
    {
        page: 'apropos', type: 'valeur', order: 1, is_active: true,
        subtitle: '01', title: 'Authenticité',
        content:  "Chaque création reflète l'âme de l'Afrique, ses traditions et sa modernité.",
    },
    {
        page: 'apropos', type: 'valeur', order: 2, is_active: true,
        subtitle: '02', title: 'Excellence',
        content:  'Nous visons la perfection dans chaque détail, chaque tissu, chaque couture.',
    },
    {
        page: 'apropos', type: 'valeur', order: 3, is_active: true,
        subtitle: '03', title: 'Innovation',
        content:  "Allier savoir-faire artisanal et vision contemporaine pour créer l'unique.",
    },
    {
        page: 'apropos', type: 'valeur', order: 4, is_active: true,
        subtitle: '04', title: 'Durabilité',
        content:  "Une mode responsable qui respecte les artisans, les matières et l'environnement.",
    },
    {
        page: 'apropos', type: 'valeur', order: 5, is_active: true,
        subtitle: '05', title: 'Communauté',
        content:  "Créer du lien, valoriser les talents locaux et soutenir l'entrepreneuriat africain.",
    },
    {
        page: 'apropos', type: 'valeur', order: 6, is_active: true,
        subtitle: '06', title: 'Empowerment',
        content:  "Permettre à chacun d'exprimer son identité et d'affirmer sa singularité.",
    },
];

// ─── IMPACT ───────────────────────────────────────────────────────────────────

const IMPACT_MVV = [
    {
        page: 'impact', type: 'impact_mvv', order: 1, is_active: true,
        subtitle: 'Mission',
        content:  "Diffuser la richesse culturelle africaine à travers une mode éthique, innovante et accessible.",
    },
    {
        page: 'impact', type: 'impact_mvv', order: 2, is_active: true,
        subtitle: 'Vision',
        content:  "Devenir la référence mondiale de la mode africaine contemporaine d'excellence.",
    },
    {
        page: 'impact', type: 'impact_mvv', order: 3, is_active: true,
        subtitle: 'Valeurs',
        content:  "Authenticité, excellence, durabilité, communauté — au cœur de chaque décision.",
    },
];

const IMPACT_STATS = [
    { page: 'impact', type: 'impact_stat', order: 1, is_active: true, subtitle: '500+', title: 'Pièces créées' },
    { page: 'impact', type: 'impact_stat', order: 2, is_active: true, subtitle: '100+', title: 'Artisans soutenus' },
    { page: 'impact', type: 'impact_stat', order: 3, is_active: true, subtitle: '4',    title: 'Programmes actifs' },
    { page: 'impact', type: 'impact_stat', order: 4, is_active: true, subtitle: '15+',  title: "Années d'impact" },
];

const IMPACT_ENGAGEMENTS = [
    {
        page: 'impact', type: 'impact_engagement', order: 1, is_active: true,
        subtitle: '01', title: 'Mode Éthique',
        content:  "Nous sélectionnons des matières premières durables, favorisons des processus de production respectueux de l'environnement.",
    },
    {
        page: 'impact', type: 'impact_engagement', order: 2, is_active: true,
        subtitle: '02', title: 'Valorisation Artisanale',
        content:  "Nous collaborons avec des artisans locaux, préservant les techniques traditionnelles tout en créant de l'emploi.",
    },
    {
        page: 'impact', type: 'impact_engagement', order: 3, is_active: true,
        subtitle: '03', title: 'Fashion Program',
        content:  "Notre programme de formation accompagne la nouvelle génération de créateurs africains vers l'excellence.",
    },
    {
        page: 'impact', type: 'impact_engagement', order: 4, is_active: true,
        subtitle: '04', title: 'Personal Branding',
        content:  "Nous aidons les entrepreneurs africains à développer leur identité visuelle et à affirmer leur leadership.",
    },
];

// ─── Groupes à insérer ────────────────────────────────────────────────────────

const GROUPS = [
    // Home
    { page: 'home',    type: 'hero_slide',        data: HOME_HERO_SLIDES },
    { page: 'home',    type: 'intro',              data: HOME_INTRO },
    { page: 'home',    type: 'tagline',            data: HOME_TAGLINE },
    { page: 'home',    type: 'univers',            data: HOME_UNIVERS },
    { page: 'home',    type: 'personal_branding',  data: HOME_PERSONAL_BRANDING },
    { page: 'home',    type: 'ethical_fashion',    data: HOME_ETHICAL_FASHION },
    { page: 'home',    type: 'blog_banner',        data: HOME_BLOG_BANNER },
    { page: 'home',    type: 'home_stat',          data: HOME_STATS },
    // À Propos
    { page: 'apropos', type: 'frise',              data: APROPOS_FRISE },
    { page: 'apropos', type: 'histoire',           data: APROPOS_HISTOIRE },
    { page: 'apropos', type: 'stat',               data: APROPOS_STATS },
    { page: 'apropos', type: 'valeur',             data: APROPOS_VALEURS },
    // Confidentialité
    { page: 'confidentialite', type: 'legal',      data: LEGAL_BLOCS },
    // Impact
    { page: 'impact',  type: 'impact_mvv',         data: IMPACT_MVV },
    { page: 'impact',  type: 'impact_stat',        data: IMPACT_STATS },
    { page: 'impact',  type: 'impact_engagement',  data: IMPACT_ENGAGEMENTS },
];

async function seedSections() {
    let inserted = 0;
    let skipped  = 0;

    try {
        await Section.updateOne({ page: 'confidentialite', type: 'legal', content: EDITEUR_V1 }, { $set: { content: EDITEUR } });
        await Section.updateOne({ page: 'confidentialite', type: 'legal', content: DONNEES_V1 }, { $set: { content: DONNEES } });
        // Aligné sur « 15+ années d'expérience » (À propos) : l'activité a débuté en 2011.
        await Section.updateOne({ page: 'impact', type: 'impact_stat', subtitle: '5+', title: "Années d'impact" }, { $set: { subtitle: '15+' } });
    } catch (err) {
        console.error('❌ [seed] Mise à jour des textes :', err.message);
    }

    for (const { page, type, data } of GROUPS) {
        try {
            const count = await Section.countDocuments({ page, type });
            if (count === 0) {
                await Section.insertMany(data);
                console.log(`✅ [seed] ${data.length} doc(s) insérés → page="${page}" type="${type}"`);
                inserted += data.length;
            } else {
                console.log(`ℹ️  [seed] Déjà présents (${count}) → page="${page}" type="${type}" — ignoré`);
                skipped++;
            }
        } catch (err) {
            console.error(`❌ [seed] Erreur page="${page}" type="${type}" :`, err.message);
        }
    }

    console.log(`\n📦 Seed terminé : ${inserted} document(s) insérés, ${skipped} groupe(s) ignorés.`);
}

module.exports = seedSections;
