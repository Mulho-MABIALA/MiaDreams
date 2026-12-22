import { Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

// Inscription uniquement si la case est cochée. Un échec (ex. e-mail déjà inscrit)
// ne doit jamais bloquer l'envoi du formulaire principal.
export function subscribeIf(accepted, email) {
    if (!accepted || !email?.trim()) return;
    axios.post('/api/newsletter', { email: email.trim() }).catch(() => {});
}

// Case facultative et décochée par défaut.
export default function NewsletterOptIn({ checked, onChange, className = '' }) {
    const { t } = useLanguage();
    return (
        <label className={`flex items-start gap-3 cursor-pointer text-left font-glacial text-sm text-white/65 leading-relaxed ${className}`}>
            <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)}
                   className="mt-1 w-4 h-4 flex-shrink-0 accent-gold cursor-pointer" />
            <span>
                {t('newsletter_optin')}{' '}
                <Link to="/confidentialite" target="_blank" className="underline underline-offset-2 hover:text-gold transition-colors">
                    {t('newsletter_optin_more')}
                </Link>
            </span>
        </label>
    );
}
