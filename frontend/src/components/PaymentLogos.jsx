// Logos des moyens de paiement acceptés (fichiers dans public/img/paiement/).
// Pour ajouter un logo : déposer l'image dans ce dossier et l'ajouter ici.
const LOGOS = [
    { src: '/img/paiement/wave.png',         alt: 'Wave' },
    { src: '/img/paiement/orange-money.png', alt: 'Orange Money' },
    { src: '/img/paiement/mtn.png',          alt: 'MTN Mobile Money' },
    { src: '/img/paiement/moov-money.png',   alt: 'Moov Money' },
    { src: '/img/paiement/visa.png',         alt: 'Carte bancaire (Visa)' },
    { src: '/img/paiement/mastercard.png',   alt: 'Carte bancaire (Mastercard)' },
];

export default function PaymentLogos({ height = 24, className = '' }) {
    const width = Math.round(height * 1.6);
    return (
        <div className={`flex flex-wrap items-center gap-1.5 ${className}`} aria-label="Moyens de paiement acceptés">
            {LOGOS.map(l => (
                <img key={l.src} src={l.src} alt={l.alt} title={l.alt} loading="lazy"
                     width={width} height={height} style={{ width, height }}
                     className="rounded-[4px] object-cover ring-1 ring-white/15 flex-shrink-0" />
            ))}
        </div>
    );
}
