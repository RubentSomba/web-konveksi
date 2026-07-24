import { Head, Link } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';

// ============================================================
// IKON SVG
// ============================================================
const IconShirt = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
    </svg>
);

const IconSuit = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 8 6l-5 1 1 4h2l1 10h10l1-10h2l1-4-5-1-4-3Zm0 0v7m-2-5 2 5 2-5" />
    </svg>
);

const IconFlag = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 21V3m0 0 16 5-16 5" />
    </svg>
);

const IconJacket = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 3 2 8v13h6v-7h8v7h6V8l-4-5M6 3l2 4h8l2-4M6 3c0 0 1 2 6 2s6-2 6-2M12 7v13" />
    </svg>
);

const IconStar = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
    </svg>
);

const IconTag = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
    </svg>
);

const IconClock = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const IconShield = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
);

const IconNeedle = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15m-14.8-.5 7 4 7-4m-14 0 7-9 7 9" />
    </svg>
);

const IconWA = ({ size = 'sm' }) => {
    const cls = size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={cls} viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
    );
};

const IconChevronDown = ({ open }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
    </svg>
);

const IconQuote = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
);

// ============================================================
// DATA KONTEN STATIS
// ============================================================
const layanan = [
    {
        id: 'layanan-jas-almamater',
        icon: <IconSuit />,
        judul: 'Jas Almamater',
        deskripsi: 'Produksi jas almamater berkualitas tinggi untuk universitas, sekolah, dan organisasi. Pilihan bahan premium dengan jahitan rapi dan presisi.',
        badge: 'Terlaris',
        warnaBadge: 'bg-blue-600 text-white',
    },
    {
        id: 'layanan-seragam-pdh',
        icon: <IconShirt />,
        judul: 'Seragam PDH / PDL',
        deskripsi: 'Seragam Pakaian Dinas Harian dan Lapangan untuk instansi pemerintah, perusahaan, hingga organisasi kemasyarakatan dengan standar kerapian tinggi.',
        badge: 'Populer',
        warnaBadge: 'bg-slate-700 text-white',
    },
    {
        id: 'layanan-kaos-partai',
        icon: <IconFlag />,
        judul: 'Kaos Partai',
        deskripsi: 'Produksi kaos partai dan kampanye dalam jumlah besar. Sablon berkualitas, warna tajam, dan pengerjaan cepat untuk logistik kampanye Anda.',
        badge: 'Cepat',
        warnaBadge: 'bg-sky-500 text-white',
    },
    {
        id: 'layanan-jaket-wearpack',
        icon: <IconJacket />,
        judul: 'Jaket / Wearpack',
        deskripsi: 'Jaket komunitas, jaket organisasi, hingga wearpack safety untuk kebutuhan industri. Bahan tebal dan nyaman dengan desain sesuai permintaan.',
        badge: 'Baru',
        warnaBadge: 'bg-emerald-600 text-white',
    },
];

const fitur = [
    { id: 'fitur-kualitas-premium', icon: <IconStar />, judul: 'Kualitas Premium', deskripsi: 'Bahan pilihan terbaik dengan jahitan presisi untuk hasil yang memuaskan dan tahan lama.', warna: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'fitur-harga-pabrik', icon: <IconTag />, judul: 'Harga Pabrik', deskripsi: 'Langsung dari produsen tanpa perantara, dapatkan harga terbaik untuk volume berapapun.', warna: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'fitur-tepat-waktu', icon: <IconClock />, judul: 'Tepat Waktu', deskripsi: 'Komitmen penuh terhadap jadwal pengiriman. Kami mengerti bahwa waktu adalah segalanya.', warna: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'fitur-garansi', icon: <IconShield />, judul: 'Garansi Produk', deskripsi: 'Setiap produk dijamin kualitasnya. Jika tidak sesuai, kami siap bertanggung jawab penuh.', warna: 'text-violet-600', bg: 'bg-violet-50' },
    { id: 'fitur-jahitan-rapi', icon: <IconNeedle />, judul: 'Jahitan Rapi', deskripsi: 'Dikerjakan oleh penjahit berpengalaman dengan mesin industri modern untuk hasil yang sempurna.', warna: 'text-rose-500', bg: 'bg-rose-50' },
    {
        id: 'fitur-desain-custom',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
            </svg>
        ),
        judul: 'Desain Custom',
        deskripsi: 'Menerima pembuatan desain gratis sesuai kebutuhan. Tim desainer kami siap mewujudkan ide Anda.',
        warna: 'text-teal-600',
        bg: 'bg-teal-50',
    },
];

const alurPemesanan = [
    {
        step: '01',
        judul: 'Konsultasi',
        deskripsi: 'Hubungi kami via WhatsApp atau langsung ke workshop. Ceritakan kebutuhan, desain, dan jumlah pesanan Anda.',
        ikon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
            </svg>
        ),
    },
    {
        step: '02',
        judul: 'Sample & Uang Muka',
        deskripsi: 'Kami buatkan contoh (sample) desain untuk persetujuan. Setelah ACC, lakukan pembayaran uang muka (DP) untuk memulai produksi.',
        ikon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
            </svg>
        ),
    },
    {
        step: '03',
        judul: 'Produksi Massal',
        deskripsi: 'Tim produksi kami mengerjakan pesanan dengan mesin modern dan kontrol kualitas ketat di setiap tahap pengerjaan.',
        ikon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
            </svg>
        ),
    },
    {
        step: '04',
        judul: 'Pelunasan & Pengiriman',
        deskripsi: 'Setelah produksi selesai, lakukan pelunasan pembayaran. Pesanan siap dikirim ke seluruh Indonesia atau bisa diambil langsung.',
        ikon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
        ),
    },
];

// ============================================================
// KOMPONEN FAQ ACCORDION
// ============================================================
function FaqItem({ item }) {
    const [open, setOpen] = useState(false);
    return (
        <div id={`faq-${item.id}`} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50 transition-colors duration-200"
            >
                <span className="font-semibold text-slate-800 text-base">{item.pertanyaan}</span>
                <IconChevronDown open={open} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-4">
                    {item.jawaban}
                </div>
            </div>
        </div>
    );
}

// ============================================================
// KOMPONEN UTAMA
// ============================================================
export default function Welcome({ auth, portfolios, settings, testimonials, faqs }) {
    const nomorWA = settings.contact_wa || '6281234567890';
    const pesanWA = encodeURIComponent('Halo, saya ingin konsultasi mengenai jasa konveksi Anda. Mohon informasinya.');
    const linkWA = `https://wa.me/${nomorWA}?text=${pesanWA}`;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollContainerRef = useRef(null);
    const scrollLeft = () => scrollContainerRef.current?.scrollBy({ left: -360, behavior: 'smooth' });
    const scrollRight = () => scrollContainerRef.current?.scrollBy({ left: 360, behavior: 'smooth' });

    const navItems = [
        { label: 'Beranda', href: '#beranda' },
        { label: 'Tentang Kami', href: '#tentang-kami' },
        { label: 'Layanan', href: '#layanan' },
        { label: 'Portofolio', href: '#portofolio' },
        { label: 'Cara Pesan', href: '#cara-pesan' },
        { label: 'FAQ', href: '#faq' },
        { label: 'Kontak', href: '#kontak' },
    ];

    return (
        <>
            <Head title="Konveksi Seragam & Jas Almamater | KonveksiKini — Solusi B2B Terpercaya" />

            <div className="min-h-screen bg-white font-sans antialiased">

                {/* ============================================================ */}
                {/* NAVBAR */}
                {/* ============================================================ */}
                <nav
                    id="navbar"
                    className={`fixed top-0 left-0 right-0 z-[9999] w-full transition-all duration-300 ${
                        isScrolled
                            ? 'bg-slate-900/85 backdrop-blur-lg border-b border-slate-800/80 shadow-lg py-0'
                            : 'bg-transparent border-b border-transparent py-2'
                    }`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
                            <a href="#beranda" id="logo-brand" className="flex items-center gap-3 flex-shrink-0">
                                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
                                    <IconShirt className="w-6 h-6 text-white" />
                                </div>
                                <div className="leading-tight">
                                    <span className="block text-base font-extrabold text-white tracking-tight">KonveksiKini</span>
                                    <span className="block text-xs text-blue-400 font-medium -mt-0.5">Solusi Seragam B2B</span>
                                </div>
                            </a>

                            <ul className="hidden xl:flex items-center gap-1">
                                {navItems.map((item) => (
                                    <li key={item.label}>
                                        <a href={item.href} className="px-3 py-2 text-sm font-medium text-slate-300 rounded-lg hover:text-white hover:bg-white/10 transition-all duration-150 whitespace-nowrap">
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex items-center gap-2 flex-shrink-0">
                                {auth?.user ? (
                                    <Link href={route('dashboard')} className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors duration-150">
                                        Dashboard
                                    </Link>
                                ) : null}
                                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="xl:hidden relative z-[99999] inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none transition-all duration-200">
                                    {mobileMenuOpen ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Mobile Menu */}
                        <div className={`xl:hidden absolute top-full left-0 w-full bg-slate-900/95 backdrop-blur-lg border-b border-slate-800 overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-96 opacity-100 py-4' : 'max-h-0 opacity-0'}`}>
                            <ul className="flex flex-col gap-0.5 px-4">
                                {navItems.map((item) => (
                                    <li key={item.label}>
                                        <a href={item.href} onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-sm font-semibold text-slate-300 rounded-xl hover:text-white hover:bg-white/10 transition-all duration-200">
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </nav>

                {/* ============================================================ */}
                {/* SECTION 1 — HERO (DARK — foto background) */}
                {/* ============================================================ */}
                <section id="beranda" className="relative pt-32 pb-24 lg:pt-36 lg:pb-40" style={{ backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.50), rgba(15, 23, 42, 0.70)), url('${settings.hero_bg || 'images/hero_beranda.jpg'}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                            {/* Teks Kiri */}
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-white/80 text-xs font-semibold uppercase tracking-widest mb-6">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                                    {settings.hero_badge}
                                </div>
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
                                    {settings.hero_title}
                                </h1>
                                <p className="text-slate-300 text-lg lg:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
                                    {settings.hero_description}
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                                    <a href={linkWA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-base rounded-xl shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                                        <IconWA /> Konsultasi Gratis via WA
                                    </a>
                                    <a href="#layanan" id="btn-lihat-layanan" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base rounded-xl transition-all duration-200">
                                        Lihat Layanan
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" /></svg>
                                    </a>
                                </div>
                            </div>

                            {/* Card Kanan — Dark Glass */}
                            <div className="flex-shrink-0 w-full max-w-sm lg:max-w-md">
                                <div className="relative bg-slate-900/20 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
                                    <div className="absolute -top-3 right-5 bg-green-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-md">Garansi Kualitas</div>
                                    <div className="absolute -bottom-3 left-5 bg-blue-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-md">Free Ongkir Jatim</div>
                                    <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
                                        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-extrabold text-lg leading-tight">Produksi Massal</h3>
                                            <p className="text-slate-300 text-sm">Min. order 50 pcs, harga kompetitif</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        {[
                                            'Kapasitas hingga 5.000 pcs/bulan',
                                            'Jahitan Presisi & QC Ketat',
                                            'Pengerjaan Tepat Waktu',
                                            'Desain Custom Gratis',
                                            'Pengiriman ke Seluruh Indonesia',
                                        ].map((poin) => (
                                            <div key={poin} className="flex items-center gap-3 text-slate-200 text-sm">
                                                <div className="w-5 h-5 rounded-full bg-blue-500/30 flex items-center justify-center flex-shrink-0">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                                                </div>
                                                <span>{poin}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>



                {/* ============================================================ */}
                {/* SECTION 2 — TENTANG KAMI (BENTO GRID) */}
                {/* ============================================================ */}
                <section id="tentang-kami" className="py-20 lg:py-28 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-14">
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">
                                Tentang Kami
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                                Profil Manufaktur & Kredibilitas
                            </h2>
                        </div>

                        {/* Bento Grid Container */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                            {/* Card 1: Penjelasan Utama (Span 2) */}
                            <div className="lg:col-span-2 bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-slate-300 transition-all duration-300">
                                <div>
                                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-2">
                                        Tentang KonveksiKini
                                    </span>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 leading-tight tracking-tight">
                                        {settings.about_title}
                                    </h3>
                                    <p className="text-slate-600 text-base leading-relaxed mb-4">
                                        {settings.about_description_1}
                                    </p>
                                    <p className="text-slate-500 text-sm leading-relaxed">
                                        {settings.about_description_2}
                                    </p>
                                </div>
                                <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center justify-between">
                                    <span className="text-xs font-semibold text-slate-400">Pabrik Konveksi Terintegrasi</span>
                                    <a
                                        href="#layanan"
                                        className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                                    >
                                        Pelajari Lebih Lanjut
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Card 2: Pengalaman & Legalitas (Span 1) */}
                            <div className="lg:col-span-1 bg-blue-600 text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-lg shadow-blue-600/20">
                                <div>
                                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                                        <IconShirt className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="text-5xl font-black tracking-tight mb-2">2018</div>
                                    <div className="text-blue-100 font-semibold text-sm mb-6">
                                        Tahun Berdiri & Pengalaman Berkelanjutan
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-blue-500/60">
                                    <span className="text-xs uppercase font-bold text-blue-200 tracking-wider block mb-1">
                                        Legalitas Perusahaan
                                    </span>
                                    <span className="text-base font-bold text-white block">
                                        CV. KonveksiKini Indonesia
                                    </span>
                                </div>
                            </div>

                            {/* Card 3: Stat Klien (Span 1) */}
                            <div className="lg:col-span-1 bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-4xl font-extrabold text-slate-900 tracking-tight mb-1">500+</div>
                                    <div className="text-slate-500 font-medium text-sm">Klien Aktif Seluruh Indonesia</div>
                                </div>
                            </div>

                            {/* Card 4: Stat Kapasitas (Span 1) */}
                            <div className="lg:col-span-1 bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between">
                                <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center mb-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-4xl font-extrabold text-slate-900 tracking-tight mb-1">50.000+</div>
                                    <div className="text-slate-500 font-medium text-sm">Pcs Diproduksi per Tahun</div>
                                </div>
                            </div>

                            {/* Card 5: Garansi Kualitas (Span 1) */}
                            <div className="lg:col-span-1 bg-emerald-50/60 border border-emerald-200/80 rounded-3xl p-8 hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-6 shadow-sm">
                                    <IconShield className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <div className="text-3xl font-extrabold text-slate-900 tracking-tight mb-1">100% Garansi</div>
                                    <div className="text-slate-600 font-medium text-sm">Jaminan Kualitas Produk & QC Strict</div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ============================================================ */}
                {/* SECTION 3 — LAYANAN (BG-SLATE-50) */}
                {/* ============================================================ */}
                <section id="layanan" className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">Layanan Kami</span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Spesialisasi Produk</h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">Empat lini produk unggulan yang kami kuasai dengan standar kualitas dan pengerjaan terbaik.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {layanan.map((item, idx) => (
                                <div key={item.id} id={item.id} className="group bg-white rounded-2xl p-7 shadow-sm border border-slate-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                                    <div className="flex items-start justify-between mb-5">
                                        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                            {item.icon}
                                        </div>
                                        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${item.warnaBadge}`}>{item.badge}</span>
                                    </div>
                                    <div className="text-2xl font-black text-slate-100 mb-2 select-none">{String(idx + 1).padStart(2, '0')}</div>
                                    <h3 className="text-base font-bold text-slate-900 mb-2 tracking-tight">{item.judul}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{item.deskripsi}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============================================================ */}
                {/* SECTION 4 — KEUNGGULAN (BG-SLATE-900 DARK) */}
                {/* ============================================================ */}
                <section id="keunggulan" className="py-20 lg:py-28 bg-slate-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">Mengapa Memilih Kami</span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">Keunggulan Kami</h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">Enam pilar utama yang menjadikan kami mitra konveksi terpercaya ribuan klien di seluruh Indonesia.</p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                            {fitur.map((item) => (
                                <div key={item.id} id={item.id} className="group text-center p-6 bg-slate-800 rounded-2xl border border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition-all duration-300 cursor-default">
                                    <div className={`w-14 h-14 mx-auto ${item.bg} rounded-2xl flex items-center justify-center ${item.warna} mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300`}>
                                        {item.icon}
                                    </div>
                                    <h3 className="text-sm font-bold text-white mb-1.5">{item.judul}</h3>
                                    <p className="text-slate-400 text-xs leading-relaxed">{item.deskripsi}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============================================================ */}
                {/* SECTION 5 — PORTOFOLIO (BG-SLATE-50) */}
                {/* ============================================================ */}
                <section id="portofolio" className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
                            <div>
                                <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">Hasil Karya Kami</span>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-3 tracking-tight">Portofolio Produksi</h2>
                                <p className="text-slate-500 text-lg leading-relaxed max-w-xl">Beberapa contoh hasil produksi terbaik kami untuk berbagai klien dari seluruh Indonesia.</p>
                            </div>
                            {portfolios.length > 0 && (
                                <div className="flex gap-2 flex-shrink-0">
                                    <button onClick={scrollLeft} className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-sm transition-all" aria-label="Geser ke kiri">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                                    </button>
                                    <button onClick={scrollRight} className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-sm transition-all" aria-label="Geser ke kanan">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-10 bg-gradient-to-r from-slate-50 to-transparent z-10" />
                            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-10 bg-gradient-to-l from-slate-50 to-transparent z-10" />

                            <div ref={scrollContainerRef} className="flex overflow-x-auto gap-5 pb-6 snap-x snap-mandatory scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                                {portfolios.length === 0 ? (
                                    <div className="w-full text-center py-16 border-2 border-dashed border-slate-200 rounded-2xl">
                                        <p className="text-slate-400">Belum ada portofolio yang diunggah.</p>
                                    </div>
                                ) : (
                                    portfolios.map((item) => (
                                        <div key={item.id} id={`porto-${item.id}`} className="group relative overflow-hidden rounded-2xl shadow-sm border border-slate-200 bg-white hover:shadow-md transition-all duration-300 min-w-[280px] sm:min-w-[320px] lg:min-w-[360px] flex-shrink-0 snap-center">
                                            <div className="overflow-hidden bg-slate-100">
                                                <img src={item.gambar} alt={item.judul} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700 ease-out" loading="lazy" />
                                            </div>
                                            <div className="p-5">
                                                <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg mb-2">{item.kategori}</span>
                                                <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{item.judul}</h3>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                        <div className="text-center mt-6">
                            <a href="#kontak" className="inline-flex items-center gap-2 px-7 py-3 border-2 border-slate-300 text-slate-600 hover:bg-slate-800 hover:border-slate-800 hover:text-white font-semibold rounded-xl transition-all duration-200">
                                Lihat Info Kontak
                            </a>
                        </div>
                    </div>
                </section>

                {/* ============================================================ */}
                {/* SECTION 6 — CARA PESAN (BG-SLATE-900 DARK) */}
                {/* ============================================================ */}
                <section id="cara-pesan" className="py-20 lg:py-28 bg-slate-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">Cara Pesan</span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">Alur Pemesanan Mudah</h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">Proses pemesanan yang transparan dan mudah dipahami, hanya dalam 4 langkah sederhana.</p>
                        </div>
                        <div className="relative">
                            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-slate-700" aria-hidden="true" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                {alurPemesanan.map((item, idx) => (
                                    <div key={item.step} className="relative text-center">
                                        <div className="relative w-16 h-16 mx-auto mb-6">
                                            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white bg-blue-600 shadow-sm">{item.ikon}</div>
                                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-slate-900 border-2 border-blue-500 rounded-full flex items-center justify-center text-blue-400 text-xs font-black">{idx + 1}</div>
                                        </div>
                                        <h3 className="text-base font-bold text-white mb-2">{item.judul}</h3>
                                        <p className="text-slate-400 text-sm leading-relaxed">{item.deskripsi}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </section>

                {/* ============================================================ */}
                {/* SECTION 7 — TESTIMONI (BG-SLATE-900 DARK) */}
                {/* ============================================================ */}
                <section id="testimoni" className="py-20 lg:py-28 bg-slate-900">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">Kata Klien Kami</span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">Testimoni Pelanggan</h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">Kepuasan pelanggan adalah prioritas utama kami. Berikut apa yang mereka katakan.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {(testimonials && testimonials.length > 0) ? testimonials.map((item) => (
                                <div key={item.id} id={`testimoni-${item.id}`} className="bg-slate-800 border border-slate-700 rounded-2xl p-7 hover:border-slate-600 transition-all duration-300">
                                    <div className="mb-4"><IconQuote /></div>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">"{item.pesan}"</p>
                                    <div className="flex items-center gap-1 mb-4">
                                        {Array.from({ length: item.bintang }).map((_, i) => (
                                            <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <div className="border-t border-slate-700 pt-4">
                                        <p className="text-white font-semibold text-sm">{item.nama}</p>
                                        <p className="text-blue-400 text-xs mt-0.5">{item.instansi}</p>
                                    </div>
                                </div>
                            )) : (
                                <div className="md:col-span-3 text-center py-10">
                                    <p className="text-slate-500">Belum ada testimoni yang diterbitkan.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* ============================================================ */}
                {/* SECTION 8 — FAQ (BG-WHITE) */}
                {/* ============================================================ */}
                <section id="faq" className="py-20 lg:py-28 bg-white">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg mb-4">FAQ</span>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Pertanyaan yang Sering Diajukan</h2>
                            <p className="text-slate-500 text-lg leading-relaxed">Tidak menemukan jawaban yang Anda cari? Langsung hubungi kami via WhatsApp.</p>
                        </div>
                        <div className="space-y-3">
                            {(faqs && faqs.length > 0) ? faqs.map((item) => (
                                <FaqItem key={item.id} item={item} />
                            )) : (
                                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
                                    <p className="text-slate-400">Belum ada FAQ yang diterbitkan.</p>
                                </div>
                            )}
                        </div>

                    </div>
                </section>

                {/* ============================================================ */}
                {/* SECTION 9 — CTA BANNER (BG-BLUE-600 SOLID) */}
                {/* ============================================================ */}
                <section className="py-16 bg-blue-600">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 tracking-tight">Siap Memulai Pesanan Anda?</h3>
                        <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto leading-relaxed">Hubungi tim kami sekarang dan dapatkan penawaran harga terbaik untuk kebutuhan konveksi Anda.</p>
                        <a href={linkWA} id="btn-cta-wa-bottom" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-white hover:bg-slate-50 text-blue-600 font-bold text-base rounded-xl shadow-sm transition-all duration-200 hover:-translate-y-0.5">
                            <IconWA /> Konsultasi Gratis via WA
                        </a>
                    </div>
                </section>

                {/* ============================================================ */}
                {/* FOOTER (BG-SLATE-900) */}
                {/* ============================================================ */}
                <footer id="kontak" className="bg-slate-900 text-slate-400">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                        {/* Grid 3-kolom: Logo (lebar) | Layanan | Kontak+Jam */}
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-10">

                            {/* Kolom 1 — Identitas (2/5) */}
                            <div className="md:col-span-2">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                                        <IconShirt className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="text-white font-extrabold text-lg">KonveksiKini</span>
                                </div>
                                <p className="text-sm leading-relaxed text-slate-400 mb-4">
                                    Mitra konveksi terpercaya untuk seragam, jas almamater, kaos partai, dan jaket. Kualitas premium, harga pabrik langsung.
                                </p>
                                <p className="text-xs text-slate-500">Berdiri sejak 2018 · CV. KonveksiKini Indonesia</p>
                            </div>

                            {/* Kolom 2 — Layanan (1.5/5) */}
                            <div className="md:col-span-1 lg:col-span-1">
                                <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Layanan</h4>
                                <ul className="space-y-2.5 text-sm">
                                    {['Jas Almamater', 'Seragam PDH / PDL', 'Kaos Partai', 'Jaket / Wearpack', 'Seragam Perusahaan'].map((l) => (
                                        <li key={l}>
                                            <a href="#layanan" className="hover:text-white transition-colors">{l}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Kolom 3 — Kontak + Jam (2/5) */}
                            <div className="md:col-span-2">
                                <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Hubungi Kami</h4>
                                <ul className="space-y-3 text-sm mb-7">
                                    <li className="flex items-start gap-2.5">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                                        <div>
                                            <span>{settings.contact_address}</span>
                                            <a href={settings.contact_maps_link} target="_blank" rel="noopener noreferrer" className="block text-blue-400 hover:text-blue-300 mt-1 text-xs underline">Lihat di Google Maps</a>
                                        </div>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <span className="text-green-400 flex-shrink-0"><IconWA /></span>
                                        <a href={linkWA} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">+{settings.contact_wa}</a>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
                                        <a href={`mailto:${settings.contact_email}`} className="hover:text-blue-400 transition-colors">{settings.contact_email}</a>
                                    </li>
                                </ul>

                                <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-widest">Jam Operasional</h4>
                                <div className="text-sm text-slate-400 space-y-2">
                                    <div className="flex justify-between gap-4"><span>Senin – Jumat</span> <span className="text-slate-200 font-medium">{settings.hours_weekday || '08:00 - 17:00'}</span></div>
                                    <div className="flex justify-between gap-4"><span>Sabtu</span> <span className="text-slate-200 font-medium">{settings.hours_saturday || '08:00 - 14:00'}</span></div>
                                    <div className="flex justify-between gap-4"><span>Minggu</span> <span className="text-red-400 font-medium">{settings.hours_sunday || 'Tutup'}</span></div>
                                </div>
                            </div>
                        </div>

                        {/* Divider + Copyright */}
                        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                            <p>&#169; {new Date().getFullYear()} <Link className="hover:text-slate-300 transition-colors cursor-default" href={route('login')}>KonveksiKini</Link>. Seluruh hak cipta dilindungi undang-undang.</p>
                            <p className="flex items-center gap-1">Dibuat dengan <span className="text-red-400">&#9829;</span> untuk mitra bisnis Indonesia</p>
                        </div>
                    </div>
                </footer>

                {/* Tombol WA Floating */}
                <a href={linkWA} id="btn-wa-floating" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-[999] w-14 h-14 bg-green-500 hover:bg-green-400 text-white rounded-2xl shadow-lg flex items-center justify-center hover:-translate-y-1 transition-all duration-200">
                    <IconWA size="lg" />
                </a>
            </div>
        </>
    );
}