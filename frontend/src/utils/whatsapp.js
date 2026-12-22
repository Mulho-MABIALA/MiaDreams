/**
 * Numéro au format attendu par wa.me (indicatif + numéro, chiffres seuls), ou '' s'il est inexploitable.
 * Côte d'Ivoire : le 0 initial fait partie du numéro et se garde → 07 07 00 00 00 devient 2250707000000.
 * Un format non reconnu est laissé tel quel : mieux vaut un numéro refusé par WhatsApp
 * qu'un message envoyé à une autre personne.
 */
export function waNumber(phone) {
    const raw = String(phone || '').trim();
    const digits = raw.replace(/\D/g, '');
    if (digits.length < 8) return '';
    if (raw.startsWith('+')) return digits;
    if (digits.startsWith('00')) return digits.slice(2);
    if (/^(01|05|07|21|25|27)\d{8}$/.test(digits)) return `225${digits}`; // Côte d'Ivoire
    if (/^(7[05678]|33)\d{7}$/.test(digits)) return `221${digits}`;       // Sénégal
    return digits;
}
