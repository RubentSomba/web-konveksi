import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

const IconChevronDown = ({ open }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 text-blue-600 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
    </svg>
);

const IconWA = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
);

function FaqAccordionItem({ item, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <div className="border border-slate-200 bg-white rounded-2xl overflow-hidden shadow-sm hover:border-slate-300 transition-all duration-200">
            <button
                onClick={() => setOpen(!open)}
                className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 focus:outline-none"
            >
                <span className="font-bold text-slate-900 text-base">{item.pertanyaan}</span>
                <span className="p-1 rounded-lg bg-blue-50 flex-shrink-0">
                    <IconChevronDown open={open} />
                </span>
            </button>
            {open && (
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4 animate-in fade-in duration-200">
                    {item.jawaban}
                </div>
            )}
        </div>
    );
}

export default function FaqPublic({ faqs = [] }) {
    const linkWA = "https://wa.me/6281234567890?text=Halo%20KonveksiKini%2C%20saya%20ingin%20bertanya%20mengenai%20layanan%20konveksi";

    return (
        <>
            <Head title="Pusat Bantuan & FAQ - KonveksiKini" />

            <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 flex flex-col justify-between">
                <div>
                    {/* Header Topbar Navigation */}
                    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50">
                        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                            <Link href="/" className="flex items-center gap-3 group">
                                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md group-hover:bg-blue-500 transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
                                    </svg>
                                </div>
                                <span className="font-extrabold text-lg text-white tracking-tight">KonveksiKini</span>
                            </Link>

                            <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                                </svg>
                                Kembali ke Beranda
                            </Link>
                        </div>
                    </header>

                    {/* Content Body */}
                    <main className="py-16 sm:py-20">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                            
                            {/* Title Section */}
                            <div className="text-center mb-14">
                                <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">
                                    Pusat Bantuan & FAQ
                                </span>
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                                    Frequently Asked Questions
                                </h1>
                                <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                                    Temukan jawaban lengkap atas pertanyaan yang paling sering diajukan mengenai pemesanan seragam, jas almamater, bahan, hingga estimasi produksi.
                                </p>
                            </div>

                            {/* FAQ Accordion List */}
                            <div className="space-y-4">
                                {faqs && faqs.length > 0 ? (
                                    faqs.map((faq, index) => (
                                        <FaqAccordionItem key={faq.id || index} item={faq} defaultOpen={index === 0} />
                                    ))
                                ) : (
                                    <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-3xl bg-white">
                                        <p className="text-slate-400 font-medium">Belum ada pertanyaan FAQ yang tersedia saat ini.</p>
                                    </div>
                                )}
                            </div>

                            {/* Need More Info Banner */}
                            <div className="mt-16 bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 text-center shadow-sm">
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Masih Memiliki Pertanyaan Lain?</h3>
                                <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                                    Tim customer service kami siap membantu memberikan informasi lebih rinci sesuai spesifikasi pesanan Anda.
                                </p>
                                <a
                                    href={linkWA}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-green-500 hover:bg-green-400 text-white font-bold text-sm rounded-xl shadow-md transition-all duration-200 hover:-translate-y-0.5"
                                >
                                    <IconWA />
                                    <span>Konsultasi Langsung via WA</span>
                                </a>
                            </div>

                        </div>
                    </main>
                </div>

                {/* Footer */}
                <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-8 text-center text-xs">
                    <div className="max-w-5xl mx-auto px-4">
                        <p>© {new Date().getFullYear()} KonveksiKini Indonesia. Seluruh Hak Cipta Dilindungi.</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
