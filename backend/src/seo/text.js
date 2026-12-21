'use strict';

const ENTITIES = { '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&rsquo;': '’', '&eacute;': 'é', '&egrave;': 'è', '&agrave;': 'à' };

/** Échappe un texte pour l'insérer dans du HTML (contenu ou attribut). */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Retire balises HTML et symboles Markdown, réduit les espaces. */
const plain = (s) => String(s ?? '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/?[a-z][^>]*>/gi, ' ')
    .replace(/&[a-z0-9#]+;/gi, e => ENTITIES[e.toLowerCase()] ?? e)
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(#{1,6}|>|[-*])\s+/gm, '')
    .replace(/\*\*|__|`/g, '')
    .replace(/\s+/g, ' ').trim();

/** Coupe au dernier mot entier : Google affiche environ 160 caractères. */
const truncate = (s, max = 160) => {
    if (s.length <= max) return s;
    return s.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:.–—-]+$/, '') + '…';
};

const fcfa = (n) => `${String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;

module.exports = { esc, plain, truncate, fcfa };
