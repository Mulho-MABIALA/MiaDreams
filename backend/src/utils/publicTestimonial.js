'use strict';

const CIVILITES = /^(mme|mlle|m|mr|dr|pr|madame|mademoiselle|monsieur)\.?$/i;

/** « EVE GOUÉDJI IPO » → « EVE ». Ignore la civilité en tête (« Mme Eve … » → « Eve »). */
function firstName(name) {
    const words = String(name || '').trim().split(/\s+/);
    return (words.length > 1 && CIVILITES.test(words[0]) ? words[1] : words[0]) || '';
}

/**
 * Version publique d'un témoignage : le formulaire promet que seuls le prénom
 * et le rôle sont affichés, donc le nom complet et l'entreprise ne sortent pas de l'API.
 */
function publicTestimonial(doc) {
    const { _id, name, role, content, rating, photo, order } = doc;
    return { _id, name: firstName(name), role, content, rating, photo, order };
}

module.exports = { firstName, publicTestimonial };
