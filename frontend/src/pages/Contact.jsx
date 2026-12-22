import { useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import NewsletterOptIn, { subscribeIf } from '../components/NewsletterOptIn';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { DEFAULT_ADDRESS, DEFAULT_PHONE } from '../utils/company';

export default function Contact() {
    const { companyInfo } = useApp();
    const { t } = useLanguage();
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [optIn, setOptIn] = useState(false); // accord newsletter
    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState('');
    const [errors, setErrors] = useState({});

    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const address = companyInfo?.address || DEFAULT_ADDRESS;
    const phone   = companyInfo?.phone   || DEFAULT_PHONE;
    const email   = companyInfo?.email   || 'contact@mia-dreams.com';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setProcessing(true); setErrors({}); setSuccess('');
        try {
            const res = await axios.post('/api/contact', form);
            subscribeIf(optIn, form.email);
            setSuccess(res.data.success);
            setOptIn(false);
            setForm({ name: '', email: '', phone: '', subject: '', message: '' });
        } catch (err) {
            setErrors(err.response?.data?.errors || {});
        } finally {
            setProcessing(false);
        }
    };

    const infoItems = [
        { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z', label: t('contact_address'), value: address },
        { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', label: t('contact_phone_label'), value: phone, href: `tel:${phone.replace(/\s/g,'')}` },
        { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: t('contact_email_label'), value: email, href: `mailto:${email}` },
    ];

    return (
        <Layout title="Contact">
            {/* HERO */}
            <div className="relative h-[40vh] min-h-[280px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/img/index/home-image1.jpg')", filter: 'brightness(.18)' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(13,13,13,.5) 0%,rgba(13,13,13,.98) 100%)' }} />
                <div className="relative z-10 text-center px-6">
                    <span className="block font-lastica text-[10px] tracking-[6px] text-gold uppercase mb-5" style={{ opacity: 0, animation: 'fadeUp .8s .3s forwards' }}>{t('contact_eyebrow')}</span>
                    <h1 className="font-glacial font-light text-white uppercase tracking-[6px] mb-5" style={{ fontSize: 'clamp(2.4rem,6vw,5rem)', opacity: 0, animation: 'fadeUp .9s .5s forwards' }}>
                        {t('contact_title').split(' ').slice(0,1).join(' ')} <span className="text-gold">{t('contact_title').split(' ').slice(1).join(' ')}</span>
                    </h1>
                    <div className="w-12 h-px bg-gold mx-auto" style={{ opacity: 0, animation: 'fadeUp .8s .7s forwards' }} />
                </div>
            </div>

            <section className="bg-[#0d0d0d] py-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">

                        {/* Formulaire */}
                        <div className="reveal">
                            <span className="block font-lastica text-[9px] tracking-[5px] text-gold uppercase mb-3">{t('contact_form_title')}</span>
                            <h2 className="font-glacial text-2xl sm:text-3xl font-light text-white uppercase tracking-[2px] sm:tracking-[3px] mb-6 sm:mb-8">{t('contact_form_title')}</h2>
                            {success && (
                                <div className="mb-6 border border-gold/30 bg-gold/10 px-5 py-4">
                                    <p className="font-glacial text-sm text-gold tracking-wide">{success}</p>
                                </div>
                            )}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <input type="text" placeholder={t('contact_name')} value={form.name} onChange={e => set('name', e.target.value)} required
                                               className="w-full bg-transparent border border-white/25 text-white placeholder-white/35 px-5 py-4 font-glacial text-sm tracking-wide outline-none focus:border-gold/50 transition-colors" />
                                        {errors.name && <p className="text-red-400 text-xs mt-1 font-glacial">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <input type="email" placeholder={t('contact_email')} value={form.email} onChange={e => set('email', e.target.value)} required
                                               className="w-full bg-transparent border border-white/25 text-white placeholder-white/35 px-5 py-4 font-glacial text-sm tracking-wide outline-none focus:border-gold/50 transition-colors" />
                                        {errors.email && <p className="text-red-400 text-xs mt-1 font-glacial">{errors.email}</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <input type="tel" placeholder={t('contact_phone')} value={form.phone} onChange={e => set('phone', e.target.value)}
                                           className="w-full bg-transparent border border-white/25 text-white placeholder-white/35 px-5 py-4 font-glacial text-sm tracking-wide outline-none focus:border-gold/50 transition-colors" />
                                    <div>
                                        <input type="text" placeholder={t('contact_subject')} value={form.subject} onChange={e => set('subject', e.target.value)} required
                                               className="w-full bg-transparent border border-white/25 text-white placeholder-white/35 px-5 py-4 font-glacial text-sm tracking-wide outline-none focus:border-gold/50 transition-colors" />
                                        {errors.subject && <p className="text-red-400 text-xs mt-1 font-glacial">{errors.subject}</p>}
                                    </div>
                                </div>
                                <div>
                                    <textarea rows={6} placeholder={t('contact_message')} value={form.message} onChange={e => set('message', e.target.value)} required
                                              className="w-full bg-transparent border border-white/25 text-white placeholder-white/35 px-5 py-4 font-glacial text-sm tracking-wide outline-none focus:border-gold/50 transition-colors resize-none" />
                                    {errors.message && <p className="text-red-400 text-xs mt-1 font-glacial">{errors.message}</p>}
                                </div>
                                <NewsletterOptIn checked={optIn} onChange={setOptIn} />
                                <button type="submit" disabled={processing}
                                        className="w-full bg-gold text-[#0d0d0d] font-glacial text-[11px] tracking-[4px] uppercase py-4 hover:bg-gold-light transition-colors disabled:opacity-60 cursor-pointer">
                                    {processing ? t('contact_sending') : t('contact_send')}
                                </button>
                            </form>
                        </div>

                        {/* Infos */}
                        <div className="reveal" style={{ transitionDelay: '.15s' }}>
                            <span className="block font-lastica text-[9px] tracking-[5px] text-gold uppercase mb-3">{t('contact_coords')}</span>
                            <h2 className="font-glacial text-3xl font-light text-white uppercase tracking-[3px] mb-8">{t('contact_find')}</h2>
                            <div className="space-y-6">
                                {infoItems.map((item, i) => (
                                    <div key={i} className="flex gap-5 items-start border border-gold/10 p-5 hover:border-gold/20 transition-colors">
                                        <div className="w-10 h-10 flex-shrink-0 bg-gold/10 border border-gold/30 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon}/>
                                            </svg>
                                        </div>
                                        <div>
                                            <span className="block font-lastica text-[8px] tracking-[3px] text-gold/70 uppercase mb-2">{item.label}</span>
                                            {item.href
                                                ? <a href={item.href} className="font-glacial text-sm text-white/70 hover:text-gold transition-colors whitespace-pre-line">{item.value}</a>
                                                : <span className="font-glacial text-sm text-white/70 whitespace-pre-line">{item.value}</span>
                                            }
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
