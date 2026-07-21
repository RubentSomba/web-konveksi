import { Head, Link } from '@inertiajs/react';

// ============================================================
// IKON SVG — Digunakan di berbagai seksi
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

const IconWA = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
);

// ============================================================
// DATA KONTEN
// ============================================================
const layanan = [
    {
        id: 'layanan-jas-almamater',
        icon: <IconSuit />,
        judul: 'Jas Almamater',
        deskripsi:
            'Produksi jas almamater berkualitas tinggi untuk universitas, sekolah, dan organisasi. Tersedia berbagai pilihan bahan premium dengan jahitan rapi dan presisi.',
        badge: 'Terlaris',
        warnaBadge: 'bg-blue-100 text-blue-700',
    },
    {
        id: 'layanan-seragam-pdh',
        icon: <IconShirt />,
        judul: 'Seragam PDH / PDL',
        deskripsi:
            'Seragam Pakaian Dinas Harian dan Lapangan untuk instansi pemerintah, perusahaan, hingga organisasi kemasyarakatan dengan standar kerapian tinggi.',
        badge: 'Populer',
        warnaBadge: 'bg-indigo-100 text-indigo-700',
    },
    {
        id: 'layanan-kaos-partai',
        icon: <IconFlag />,
        judul: 'Kaos Partai',
        deskripsi:
            'Produksi kaos partai dan kampanye dalam jumlah besar. Sablon berkualitas, warna tajam, dan pengerjaan cepat untuk memenuhi kebutuhan logistik kampanye Anda.',
        badge: 'Cepat',
        warnaBadge: 'bg-sky-100 text-sky-700',
    },
];

const fitur = [
    {
        id: 'fitur-kualitas-premium',
        icon: <IconStar />,
        judul: 'Kualitas Premium',
        deskripsi: 'Bahan pilihan terbaik dengan jahitan presisi untuk hasil yang memuaskan dan tahan lama.',
        warna: 'text-yellow-500',
        bg: 'bg-yellow-50',
    },
    {
        id: 'fitur-harga-pabrik',
        icon: <IconTag />,
        judul: 'Harga Pabrik',
        deskripsi: 'Langsung dari produsen tanpa perantara, dapatkan harga terbaik untuk volume berapapun.',
        warna: 'text-green-500',
        bg: 'bg-green-50',
    },
    {
        id: 'fitur-tepat-waktu',
        icon: <IconClock />,
        judul: 'Tepat Waktu',
        deskripsi: 'Komitmen penuh terhadap jadwal pengiriman. Kami mengerti bahwa waktu adalah segalanya.',
        warna: 'text-blue-500',
        bg: 'bg-blue-50',
    },
    {
        id: 'fitur-garansi',
        icon: <IconShield />,
        judul: 'Garansi Produk',
        deskripsi: 'Setiap produk dijamin kualitasnya. Jika tidak sesuai, kami siap bertanggung jawab penuh.',
        warna: 'text-purple-500',
        bg: 'bg-purple-50',
    },
];

// ============================================================
// KOMPONEN UTAMA
// ============================================================
export default function Welcome({ auth }) {
    const nomorWA = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis Anda
    const pesanWA = encodeURIComponent(
        'Halo, saya ingin konsultasi mengenai jasa konveksi Anda. Mohon informasinya.'
    );
    const linkWA = `https://wa.me/${nomorWA}?text=${pesanWA}`;

    return (
        <>
            <Head title="Konveksi Seragam & Jas Almamater Partai | Solusi B2B Terpercaya" />

            <div className="min-h-screen bg-white font-sans antialiased">
                {/* ================================
                    NAVBAR
                ================================ */}
                <nav
                    id="navbar"
                    className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16 lg:h-20">
                            {/* Logo */}
                            <a href="#" id="logo-brand" className="flex items-center gap-3 group">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md group-hover:shadow-blue-300 transition-shadow duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
                                    </svg>
                                </div>
                                <div className="leading-tight">
                                    <span className="block text-lg font-extrabold text-slate-800 tracking-tight">
                                        KonveksiPro
                                    </span>
                                    <span className="block text-xs text-blue-600 font-medium -mt-0.5">
                                        Solusi Seragam B2B
                                    </span>
                                </div>
                            </a>

                            {/* Menu Navigasi Tengah */}
                            <ul className="hidden lg:flex items-center gap-1">
                                {[
                                    { label: 'Beranda', href: '#beranda' },
                                    { label: 'Layanan', href: '#layanan' },
                                    { label: 'Keunggulan', href: '#keunggulan' },
                                    { label: 'Kontak', href: '#kontak' },
                                ].map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            className="relative px-4 py-2 text-sm font-medium text-slate-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            {/* Tombol Login Admin */}
                            <div className="flex items-center gap-3">
                                {auth?.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md hover:shadow-blue-300 hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <Link
                                        href={route('login')}
                                        id="btn-login-admin"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md hover:shadow-blue-300 hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                                        </svg>
                                        Login Admin
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* ================================
                    HERO SECTION
                ================================ */}
                <section
                    id="beranda"
                    className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 pt-20 pb-24 lg:pt-32 lg:pb-36"
                >
                    {/* Dekorasi latar belakang */}
                    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl" />
                        <div
                            className="absolute inset-0 opacity-5"
                            style={{
                                backgroundImage:
                                    'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                                backgroundSize: '50px 50px',
                            }}
                        />
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                            {/* Konten Teks */}
                            <div className="flex-1 text-center lg:text-left">
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-xs font-semibold uppercase tracking-widest mb-6">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                                    Terpercaya Sejak 2010
                                </div>

                                {/* Judul Utama */}
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
                                    Solusi Konveksi{' '}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                                        Seragam & Jas Almamater
                                    </span>{' '}
                                    Partai Besar
                                </h1>

                                {/* Sub-judul */}
                                <p className="text-slate-300 text-lg lg:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
                                    Kami hadir sebagai mitra produksi seragam profesional untuk instansi, universitas, perusahaan, dan partai politik. Kualitas premium, harga pabrik, pengerjaan tepat waktu.
                                </p>

                                {/* CTA Buttons */}
                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                    <a
                                        href={linkWA}
                                        id="btn-cta-wa"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-base rounded-2xl shadow-lg shadow-green-500/30 hover:shadow-green-400/40 transform hover:-translate-y-0.5 transition-all duration-200"
                                    >
                                        <IconWA />
                                        Konsultasi Gratis via WA
                                    </a>
                                    <a
                                        href="#layanan"
                                        id="btn-lihat-layanan"
                                        className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-base rounded-2xl backdrop-blur-sm transition-all duration-200"
                                    >
                                        Lihat Layanan
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                                        </svg>
                                    </a>
                                </div>

                                {/* Stats mini */}
                                <div className="flex items-center justify-center lg:justify-start gap-8 mt-12 pt-8 border-t border-white/10">
                                    {[
                                        { nilai: '500+', label: 'Klien Puas' },
                                        { nilai: '50K+', label: 'Pcs Diproduksi' },
                                        { nilai: '15+', label: 'Tahun Pengalaman' },
                                    ].map((stat) => (
                                        <div key={stat.label} className="text-center">
                                            <div className="text-2xl font-extrabold text-white">{stat.nilai}</div>
                                            <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Visual Kanan */}
                            <div className="flex-shrink-0 w-full max-w-sm lg:max-w-md">
                                <div className="relative">
                                    <div className="relative bg-gradient-to-br from-blue-600/30 to-indigo-600/30 backdrop-blur-sm border border-white/10 rounded-3xl p-8 shadow-2xl">
                                        <div className="text-center">
                                            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
                                                </svg>
                                            </div>
                                            <h3 className="text-white font-bold text-xl mb-2">Produksi Massal</h3>
                                            <p className="text-slate-300 text-sm">Minimum order 50 pcs dengan harga kompetitif</p>
                                        </div>

                                        <div className="mt-6 space-y-3">
                                            {[
                                                { label: 'Jas Almamater', persen: 90 },
                                                { label: 'Seragam PDH', persen: 85 },
                                                { label: 'Kaos Partai', persen: 95 },
                                            ].map((item) => (
                                                <div key={item.label}>
                                                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                                                        <span>{item.label}</span>
                                                        <span>{item.persen}%</span>
                                                    </div>
                                                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"
                                                            style={{ width: `${item.persen}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Floating badges */}
                                    <div className="absolute -top-4 -right-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg shadow-green-500/30 rotate-3">
                                        Garansi Kualitas
                                    </div>
                                    <div className="absolute -bottom-4 -left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg shadow-blue-600/30 -rotate-2">
                                        Free Ongkir Jabodetabek
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================================
                    LAYANAN — 3 KOLOM GRID
                ================================ */}
                <section id="layanan" className="py-20 lg:py-28 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                Layanan Kami
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
                                Spesialisasi Produk
                            </h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
                                Kami fokus pada tiga lini produk unggulan yang kami kuasai dengan standar kualitas dan pengerjaan terbaik.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {layanan.map((item, idx) => (
                                <div
                                    key={item.id}
                                    id={item.id}
                                    className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="absolute top-6 right-6 text-6xl font-black text-slate-50 select-none pointer-events-none">
                                        {String(idx + 1).padStart(2, '0')}
                                    </div>

                                    <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full mb-5 ${item.warnaBadge}`}>
                                        {item.badge}
                                    </span>

                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-5 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white transition-all duration-300">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-800 mb-3">{item.judul}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed mb-6">{item.deskripsi}</p>

                                    <a
                                        href={linkWA}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                                    >
                                        Pesan Sekarang
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                        </svg>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================================
                    FITUR KEUNGGULAN — 4 KOLOM GRID
                ================================ */}
                <section id="keunggulan" className="py-20 lg:py-28 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                Mengapa Memilih Kami
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
                                Keunggulan Kami
                            </h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
                                Empat pilar utama yang menjadikan kami mitra konveksi terpercaya ribuan klien di seluruh Indonesia.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {fitur.map((item) => (
                                <div
                                    key={item.id}
                                    id={item.id}
                                    className="group text-center p-8 rounded-3xl border border-slate-100 hover:border-transparent hover:shadow-xl transition-all duration-300 cursor-default"
                                >
                                    <div className={`w-16 h-16 mx-auto ${item.bg} rounded-2xl flex items-center justify-center ${item.warna} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                                        {item.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-3">{item.judul}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{item.deskripsi}</p>
                                </div>
                            ))}
                        </div>

                        {/* CTA Banner */}
                        <div className="mt-16 relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 lg:p-14 text-center shadow-2xl shadow-blue-500/20">
                            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                                <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
                                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
                            </div>
                            <div className="relative">
                                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4">
                                    Siap Memulai Pesanan Anda?
                                </h3>
                                <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
                                    Hubungi tim kami sekarang dan dapatkan penawaran harga terbaik untuk kebutuhan konveksi Anda.
                                </p>
                                <a
                                    href={linkWA}
                                    id="btn-cta-wa-bottom"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-base rounded-2xl shadow-lg shadow-green-500/30 hover:shadow-green-400/40 transform hover:-translate-y-0.5 transition-all duration-200"
                                >
                                    <IconWA />
                                    Konsultasi Gratis via WA
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================================
                    FOOTER
                ================================ */}
                <footer id="kontak" className="bg-slate-900 text-slate-400">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
                            {/* Kolom Brand */}
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
                                        </svg>
                                    </div>
                                    <span className="text-white font-extrabold text-lg">KonveksiPro</span>
                                </div>
                                <p className="text-sm leading-relaxed text-slate-400">
                                    Mitra konveksi terpercaya untuk seragam, jas almamater, dan kaos partai. Kualitas premium dengan harga pabrik langsung.
                                </p>
                            </div>

                            {/* Kolom Layanan */}
                            <div>
                                <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Layanan</h4>
                                <ul className="space-y-2 text-sm">
                                    {['Jas Almamater', 'Seragam PDH / PDL', 'Kaos Partai', 'Seragam Perusahaan', 'Produksi Massal'].map((l) => (
                                        <li key={l}>
                                            <a href={linkWA} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                                                {l}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Kolom Kontak */}
                            <div>
                                <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Hubungi Kami</h4>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex items-start gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                        </svg>
                                        <span>Jl. Industri Raya No. 123, Jakarta Selatan, 12345</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <IconWA />
                                        <a href={linkWA} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                                            +62 812-3456-7890
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                        </svg>
                                        <a href="mailto:info@konveksipro.id" className="hover:text-blue-400 transition-colors">
                                            info@konveksipro.id
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Garis Bawah Footer */}
                        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                            <p>© {new Date().getFullYear()} KonveksiPro. Seluruh hak cipta dilindungi undang-undang.</p>
                            <p className="flex items-center gap-1">
                                Dibuat dengan
                                <span className="text-red-400">&#9829;</span>
                                untuk mitra bisnis Indonesia
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}