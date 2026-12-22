const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');
const { pushAdminNotify } = require('../utils/notify');
const { publicTestimonial } = require('../utils/publicTestimonial');

// GET /api/testimonials
router.get('/', async (req, res) => {
    try {
        const testimonials = await Testimonial.find({ is_active: true }).sort('order');
        res.json(testimonials.map(publicTestimonial));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/testimonials
router.post('/', async (req, res) => {
    try {
        const { name, role, company, email, programme, rating, content } = req.body;
        if (!name || !content || !rating) {
            return res.status(422).json({ errors: { message: 'Nom, note et témoignage sont obligatoires.' } });
        }

        await Testimonial.create({ name, role, company, email, programme, rating: parseInt(rating), content, is_active: false });

        pushAdminNotify({
            title: '⭐ Nouveau témoignage à valider',
            body:  `${name} — ${parseInt(rating)}/5`,
            url:   '/admin/temoignages',
        }).catch(e => console.error('Push admin témoignage error:', e.message));

        res.status(201).json({ success: 'Merci ! Votre témoignage a été soumis. Il sera publié après validation.' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
