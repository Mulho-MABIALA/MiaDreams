const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    name:       { type: String, required: true },
    role:       String,
    company:    String,
    email:      String, // privé : visible seulement dans l'admin
    programme:  String, // programme ou produit acheté, visible seulement dans l'admin
    content:    { type: String, required: true },
    rating:     { type: Number, min: 1, max: 5, default: 5 },
    photo:      String,
    is_active:  { type: Boolean, default: false },
    order:      { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
