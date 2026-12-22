// Coordonnées par défaut, utilisées tant que Admin → Paramètres n'est pas renseigné.
export const DEFAULT_ADDRESS  = "Cité Promogim, Bingerville, Abidjan, Côte d'Ivoire";
export const DEFAULT_PHONE    = '+225 07 77 27 45 60';
export const DEFAULT_MAPS_URL = 'https://www.google.com/maps?q=5.3808284,-3.9060769';
export const DEFAULT_EMAIL    = 'contact@mia-dreams.com';

/** Coordonnées imprimées sur les factures et reçus : Admin → Paramètres, sinon valeurs par défaut. */
export function shopContact(companyInfo) {
    return {
        address: companyInfo?.address?.trim() || DEFAULT_ADDRESS,
        phone:   companyInfo?.phone?.trim()   || DEFAULT_PHONE,
        email:   companyInfo?.email?.trim()   || DEFAULT_EMAIL,
    };
}
