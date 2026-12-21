import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

// Textes saisis dans Admin → Pages Dynamiques → Confidentialité.
export default function Confidentialite() {
    const [blocs, setBlocs] = useState([]);

    useEffect(() => {
        axios.get('/api/sections', { params: { page: 'confidentialite', type: 'legal' } })
            .then(r => setBlocs(r.data)).catch(() => {});
    }, []);

    return (
        <Layout title="Confidentialité et mentions légales">
            <div className="bg-[#0d0d0d] pt-32 pb-14 text-center px-6">
                <h1 className="display-title text-white" style={{ fontSize: 'clamp(1.6rem,4vw,3rem)' }}>
                    Confidentialité <span className="text-gold">et mentions légales</span>
                </h1>
            </div>
            <section className="bg-[#080808] py-16 lg:py-20 min-h-[50vh]">
                <div className="max-w-3xl mx-auto px-6 space-y-12">
                    {blocs.map(b => (
                        <div key={b._id}>
                            <h2 className="font-glacial text-lg text-white uppercase tracking-[2px] mb-3">{b.title}</h2>
                            <div className="gold-line mb-5" />
                            <p className="font-glacial text-sm text-white/65 leading-loose whitespace-pre-line">{b.content}</p>
                        </div>
                    ))}
                </div>
            </section>
        </Layout>
    );
}
