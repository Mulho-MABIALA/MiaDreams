import { imgSrc } from '../utils/imgSrc';

// Sections de la page À propos, saisies dans Admin → Pages Dynamiques → À Propos.
// Chacune reste masquée tant qu'elle n'a pas de contenu.

function Heading({ eyebrow, first, last }) {
    return (
        <div className="text-center mb-16 reveal">
            <span className="eyebrow justify-center">{eyebrow}</span>
            <h2 className="display-title text-3xl lg:text-4xl text-white mt-4 mb-5">
                {first} <span className="text-gold">{last}</span>
            </h2>
            <div className="gold-line-center" />
        </div>
    );
}

const paragraphs = (text) => (text || '').split('\n').filter(Boolean);

export function Frise({ items }) {
    if (!items?.length) return null;
    return (
        <section className="bg-[#080808] py-24 lg:py-32">
            <div className="max-w-4xl mx-auto px-6 lg:px-10">
                <Heading eyebrow="Notre parcours" first="LES" last="ÉTAPES" />
                <ol className="border-l border-gold/20">
                    {items.map(s => (
                        <li key={s._id} className="reveal relative pl-8 sm:pl-12 pb-12 last:pb-0">
                            <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-gold" />
                            <div className="flex flex-col sm:flex-row gap-6">
                                <div className="flex-1">
                                    <p className="font-glacial text-2xl text-gold font-light mb-2">{s.subtitle}</p>
                                    <h3 className="font-glacial text-base text-white uppercase tracking-[2px]">{s.title}</h3>
                                    {s.content && <p className="font-glacial text-sm text-white/60 leading-relaxed mt-3 whitespace-pre-line">{s.content}</p>}
                                </div>
                                {s.image && (
                                    <img src={imgSrc(s.image)} alt={`${s.title} — ${s.subtitle}`} loading="lazy"
                                         className="w-full sm:w-56 h-48 sm:h-40 object-cover flex-shrink-0" />
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function Fondatrice({ data }) {
    if (!data?.content) return null;
    return (
        <section className="bg-[#0d0d0d] py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className={`grid grid-cols-1 gap-16 lg:gap-24 items-center ${data.image ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'}`}>
                    {data.image && (
                        <div className="reveal img-hover">
                            <img src={imgSrc(data.image)} alt={data.title || 'La fondatrice'} loading="lazy"
                                 className="w-full h-[400px] lg:h-[560px] object-cover object-top" />
                        </div>
                    )}
                    <div className="reveal">
                        <span className="eyebrow">{data.subtitle || 'La fondatrice'}</span>
                        <h2 className="display-title text-3xl lg:text-4xl text-white mt-4 leading-tight">{data.title || 'LA FONDATRICE'}</h2>
                        <div className="gold-line my-6" />
                        {paragraphs(data.content).map((p, i) => (
                            <p key={i} className="font-glacial text-sm text-white/55 leading-loose mb-6">{p}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Competences({ items }) {
    if (!items?.length) return null;
    return (
        <section className="bg-[#080808] py-24 lg:py-32">
            <div className="max-w-5xl mx-auto px-6 lg:px-10">
                <Heading eyebrow="Domaines et réalisations" first="SES" last="COMPÉTENCES" />
                <dl className="border-t border-gold/15">
                    {items.map(s => (
                        <div key={s._id} className="reveal grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-8 py-6 border-b border-gold/15">
                            <dt className="font-glacial text-sm text-gold uppercase tracking-[2px]">{s.title}</dt>
                            <dd className="sm:col-span-2 font-glacial text-sm text-white/65 leading-relaxed whitespace-pre-line">{s.content}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

function Cards({ items }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px">
            {items.map(s => (
                <div key={s._id} className="reveal border border-gold/8 bg-[#0f0f0f] p-8">
                    {s.subtitle && <p className="font-glacial text-lg text-gold font-light mb-3">{s.subtitle}</p>}
                    <h3 className="font-glacial text-base text-white uppercase tracking-[2px]">{s.title}</h3>
                    {s.content && <p className="font-glacial text-sm text-white/60 leading-relaxed mt-3 whitespace-pre-line">{s.content}</p>}
                </div>
            ))}
        </div>
    );
}

export function Engagements({ items }) {
    if (!items?.length) return null;
    return (
        <section className="bg-[#0d0d0d] py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <Heading eyebrow="Économie sociale et solidaire" first="SES" last="ENGAGEMENTS" />
                <Cards items={items} />
            </div>
        </section>
    );
}

export function Reconnaissances({ items, partners }) {
    if (!items?.length) return null;
    return (
        <section className="bg-[#080808] py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <Heading eyebrow="Prix et partenaires" first="NOS" last="RECONNAISSANCES" />
                <Cards items={items} />
                {partners?.length > 0 && (
                    <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 mt-16">
                        {partners.map(p => (
                            <li key={p._id}>
                                {p.logo
                                    ? <img src={imgSrc(p.logo)} alt={p.name} loading="lazy" className="h-12 w-auto object-contain opacity-70" />
                                    : <span className="font-glacial text-xs tracking-[2px] uppercase text-white/60">{p.name}</span>}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}

export function Galerie({ items }) {
    const photos = (items || []).filter(s => s.image);
    if (!photos.length) return null;
    return (
        <section className="bg-[#0d0d0d] py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <Heading eyebrow="En images" first="NOTRE" last="GALERIE" />
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {photos.map(s => (
                        <figure key={s._id} className="reveal">
                            <img src={imgSrc(s.image)} alt={s.title || 'Mia Dreams & Co'} loading="lazy" className="w-full aspect-[4/5] object-cover" />
                            {s.title && <figcaption className="font-glacial text-xs text-white/55 mt-2">{s.title}</figcaption>}
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
