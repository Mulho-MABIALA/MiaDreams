const mongoose = require('mongoose');
const slugify = require('slugify');

const moduleSchema = new mongoose.Schema({
    title:       { type: String, required: true },
    description: String,
}, { _id: false });

const programmeSchema = new mongoose.Schema({
    name:         { type: String, required: true },
    slug:         { type: String, unique: true },
    description:  String,
    image:        String,
    youtube_id:   String,
    duration:     String,   // ex: "6 semaines"
    price:        String,   // ex: "150 000 FCFA" — affichage libre
    is_paid:      { type: Boolean, default: false }, // formation payante : paiement CinetPay requis à l'inscription
    price_amount: { type: Number, default: 0 },      // montant exact en FCFA débité par CinetPay (utilisé seulement si is_paid)
    format:       { type: String, enum: ['présentiel', 'en ligne', 'hybride'], default: 'présentiel' },
    level:        { type: String, enum: ['débutant', 'intermédiaire', 'avancé', 'tous niveaux'], default: 'tous niveaux' },
    start_date:   String,   // ex: "15 janvier 2025"
    end_date:     String,   // ex: "28 mars 2025"
    max_places:   { type: Number, default: 0 },  // 0 = illimité
    is_open:      { type: Boolean, default: true },
    modules:      [moduleSchema],
    is_active:    { type: Boolean, default: true },
    order:        { type: Number, default: 0 },
}, { timestamps: true });

programmeSchema.pre('save', function(next) {
    if (!this.slug || (this.isModified('name') && !this.isModified('slug'))) { // un slug fourni est respecté
        this.slug = slugify(this.name, { lower: true, strict: true });
    }
    next();
});

module.exports = mongoose.model('Programme', programmeSchema);
