import { Head, Link } from '@inertiajs/react';
import { useState, useRef } from 'react';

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

const IconCheckCircle = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const IconChevronDown = ({ open }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
    </svg>
);

const IconQuote = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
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
            'Produksi jas almamater berkualitas tinggi untuk universitas, sekolah, dan organisasi. Pilihan bahan premium dengan jahitan rapi dan presisi.',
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
            'Produksi kaos partai dan kampanye dalam jumlah besar. Sablon berkualitas, warna tajam, dan pengerjaan cepat untuk logistik kampanye Anda.',
        badge: 'Cepat',
        warnaBadge: 'bg-sky-100 text-sky-700',
    },
    {
        id: 'layanan-jaket-wearpack',
        icon: <IconJacket />,
        judul: 'Jaket / Wearpack',
        deskripsi:
            'Jaket komunitas, jaket organisasi, hingga wearpack safety untuk kebutuhan industri. Bahan tebal dan nyaman dengan desain sesuai permintaan.',
        badge: 'Baru',
        warnaBadge: 'bg-emerald-100 text-emerald-700',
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
    {
        id: 'fitur-jahitan-rapi',
        icon: <IconNeedle />,
        judul: 'Jahitan Rapi',
        deskripsi: 'Dikerjakan oleh penjahit berpengalaman dengan mesin industri modern untuk hasil yang sempurna.',
        warna: 'text-rose-500',
        bg: 'bg-rose-50',
    },
    {
        id: 'fitur-desain-custom',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
            </svg>
        ),
        judul: 'Desain Custom',
        deskripsi: 'Menerima pembuatan desain gratis sesuai kebutuhan. Tim desainer kami siap mewujudkan ide Anda.',
        warna: 'text-teal-500',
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

const testimoni = [
    {
        id: 'testimoni-1',
        nama: 'Dr. Ahmad Fauzi, M.Si.',
        instansi: 'Universitas Nusantara Jaya',
        pesan: 'Jas almamater yang diproduksi sangat memuaskan. Kualitas bahan premium, jahitan rapi, dan yang terpenting pengiriman tepat waktu sebelum wisuda. Sangat direkomendasikan!',
        bintang: 5,
    },
    {
        id: 'testimoni-2',
        nama: 'Ibu Ratna Dewi',
        instansi: 'Sekretaris Dinas Komunikasi Kota Bandung',
        pesan: 'Seragam PDH untuk seluruh pegawai dinas kami dikerjakan dengan sangat profesional. Harga bersaing, kualitas tidak mengecewakan. Kami sudah 3 kali memesan dan selalu puas.',
        bintang: 5,
    },
    {
        id: 'testimoni-3',
        nama: 'Bpk. Hendra Kusuma',
        instansi: 'Bendahara DPC Partai Rakyat Maju',
        pesan: 'Kaos partai kami untuk kampanye pilkada kemarin selesai super cepat, padahal jumlahnya ribuan pcs. Sablon tidak pecah dan warna tetap cerah. Terima kasih KonveksiKini!',
        bintang: 5,
    },
];

const faqData = [
    {
        id: 'faq-1',
        pertanyaan: 'Berapa minimal order (MOQ) untuk setiap produk?',
        jawaban: 'Minimal order kami adalah 50 pcs per desain untuk kaos dan seragam, serta 25 pcs untuk jas almamater dan jaket. Semakin banyak jumlah pesanan, semakin murah harga per pcsnya.',
    },
    {
        id: 'faq-2',
        pertanyaan: 'Apakah bisa menggunakan desain/logo custom milik kami sendiri?',
        jawaban: 'Tentu saja! Kami menerima desain custom dari pelanggan. Anda bisa mengirimkan file desain dalam format AI, CDR, atau PNG resolusi tinggi via WhatsApp. Tim desainer kami juga siap membantu proses desain jika diperlukan.',
    },
    {
        id: 'faq-3',
        pertanyaan: 'Berapa lama waktu pengerjaan (produksi)?',
        jawaban: 'Estimasi waktu pengerjaan normal adalah 14–21 hari kerja setelah DP diterima dan desain disetujui. Untuk kebutuhan mendesak, kami menyediakan layanan produksi ekspres (biaya tambahan berlaku). Hubungi kami untuk info lebih lanjut.',
    },
    {
        id: 'faq-4',
        pertanyaan: 'Apakah ada garansi jika produk tidak sesuai?',
        jawaban: 'Ya, kami memberikan garansi penuh. Jika terdapat cacat produksi atau ketidaksesuaian dengan spesifikasi yang telah disepakati, kami akan memperbaiki atau mengganti produk tanpa biaya tambahan.',
    },
    {
        id: 'faq-5',
        pertanyaan: 'Apakah pengiriman tersedia ke seluruh Indonesia?',
        jawaban: 'Ya, kami melayani pengiriman ke seluruh wilayah Indonesia melalui jasa ekspedisi terpercaya. Untuk area Jatim, tersedia layanan free ongkir dengan minimum order tertentu.',
    },
];

// ============================================================
// KOMPONEN FAQ ITEM
// ============================================================
function FaqItem({ item }) {
    const [open, setOpen] = useState(false);
    return (
        <div id={item.id} className="border border-slate-200 rounded-2xl overflow-hidden">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-slate-50 transition-colors duration-200"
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
export default function Welcome({ auth, portfolios }) {
    const nomorWA = '6281234567890';
    const pesanWA = encodeURIComponent(
        'Halo, saya ingin konsultasi mengenai jasa konveksi Anda. Mohon informasinya.'
    );
    const linkWA = `https://wa.me/${nomorWA}?text=${pesanWA}`;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const scrollContainerRef = useRef(null);

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
        }
    };
    
    const navItems = [
        { label: 'Beranda', href: '#beranda' },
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

                {/* ========================================
                    NAVBAR
                ======================================== */}
                <nav
                    id="navbar"
                    className="sticky top-0 z-[9999] bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">

                            {/* Logo */}
                            <a href="#beranda" id="logo-brand" className="flex items-center gap-3 group flex-shrink-0">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md group-hover:shadow-blue-300 transition-shadow duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
                                    </svg>
                                </div>
                                <div className="leading-tight">
                                    <span className="block text-lg font-extrabold text-slate-800 tracking-tight">KonveksiKini</span>
                                    <span className="block text-xs text-blue-600 font-medium -mt-0.5">Solusi Seragam B2B</span>
                                </div>
                            </a>

                            {/* Menu Tengah — Desktop */}
                            <ul className="hidden xl:flex items-center gap-0.5">
                                {navItems.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            className="px-3 py-2 text-sm font-medium text-slate-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 whitespace-nowrap"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            {/* Kanan: WA + Hamburger */}
                            <div className="flex items-center gap-3 flex-shrink-0">
                                <a
                                    href={linkWA}
                                    id="btn-wa-navbar"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-green-500 hover:bg-green-400 rounded-xl shadow-md hover:shadow-green-300 transition-all duration-200"
                                >
                                    <IconWA />
                                    WhatsApp
                                </a>
                                {auth?.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md hover:shadow-blue-300 hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
                                    >
                                        Dashboard
                                    </Link>
                                ) : null}
                                <button
                                    id="btn-hamburger"
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                                    aria-label="Toggle menu navigasi"
                                >
                                    {mobileMenuOpen ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Mobile Dropdown Menu */}
                        <div className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                            mobileMenuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'
                        }`}>
                            <ul className="flex flex-col gap-1 pt-2 border-t border-slate-100">
                                {navItems.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="block px-4 py-2.5 text-sm font-medium text-slate-600 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                                <li className="pt-2">
                                    <a
                                        href={linkWA}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-green-500 hover:bg-green-400 rounded-lg transition-all duration-200"
                                    >
                                        <IconWA />
                                        Hubungi via WhatsApp
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>

                {/* ========================================
                    HERO SECTION (Clean B2B Style)
                ======================================== */}
                <section
                    id="beranda"
                    className="relative pt-20 pb-24 lg:pt-32 lg:pb-36 border-b border-slate-800"
                    style={{
                        backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.95)), url('images/hero_beranda.jpg')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundAttachment: 'scroll'
                    }}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                            {/* Teks */}
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-300 text-xs font-semibold uppercase tracking-widest mb-6">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                                    Terpercaya Sejak 2018
                                </div>

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
                                    Solusi Konveksi{' '}
                                    <span className="text-blue-400">
                                        Seragam & Jas Almamater
                                    </span>{' '}
                                    Partai Besar
                                </h1>

                                <p className="text-slate-300 text-lg lg:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
                                    Mitra produksi seragam profesional untuk instansi, universitas, perusahaan, dan partai politik. Kualitas premium, harga pabrik, pengerjaan tepat waktu.
                                </p>

                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                    <a
                                        href={linkWA}
                                        id="btn-cta-wa-hero"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-base rounded-2xl shadow-lg shadow-green-900/30 transform hover:-translate-y-0.5 transition-all duration-200"
                                    >
                                        <IconWA />
                                        Konsultasi Gratis via WA
                                    </a>
                                    <a
                                        href="#layanan"
                                        id="btn-lihat-layanan"
                                        className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-base rounded-2xl transition-all duration-200"
                                    >
                                        Lihat Layanan
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                                        </svg>
                                    </a>
                                </div>

                                <div className="flex items-center justify-center lg:justify-start gap-8 mt-12 pt-8 border-t border-slate-800">
                                    {[
                                        { nilai: '500+', label: 'Klien Puas' },
                                        { nilai: '50K+', label: 'Pcs Diproduksi' },
                                        { nilai: '100%', label: 'Garansi Kualitas' },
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
                                    <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-8 shadow-2xl">
                                        <div className="text-center">
                                            <div className="w-20 h-20 mx-auto mb-6 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
                                                </svg>
                                            </div>
                                            <h3 className="text-white font-bold text-xl mb-2">Produksi Massal</h3>
                                            <p className="text-slate-400 text-sm">Minimum order 50 pcs dengan harga kompetitif</p>
                                        </div>
                                        <div className="mt-6 space-y-3">
                                            {[
                                                'Kapasitas Besar hingga 5.000 pcs/bulan',
                                                'Jahitan Presisi & Kontrol Kualitas Ketat',
                                                'Pengerjaan Tepat Waktu, Selalu',
                                                'Desain Custom Gratis Bersama Tim Kami',
                                                'Pengiriman ke Seluruh Indonesia',
                                            ].map((poin) => (
                                                <div key={poin} className="flex items-center gap-2.5 text-slate-300 text-sm">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                                    </svg>
                                                    <span>{poin}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Badge Lurus & Rapi */}
                                    <div className="absolute -top-3 right-4 bg-green-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-md border border-green-500">
                                        Garansi Kualitas
                                    </div>
                                    <div className="absolute -bottom-3 left-4 bg-blue-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-md border border-blue-500">
                                        Free Ongkir Jatim
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ========================================
                    TENTANG KAMI
                ======================================== */}
                <section id="tentang-kami" className="py-20 lg:py-28 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                            {/* Visual Kiri */}
                            <div className="flex-shrink-0 w-full max-w-md">
                                <div className="relative">
                                    <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl border border-slate-800">
                                        <div className="grid grid-cols-2 gap-4">
                                            {[
                                                { nilai: '2018', label: 'Tahun Berdiri' },
                                                { nilai: '500+', label: 'Klien Aktif' },
                                                { nilai: '50K+', label: 'Pcs / Tahun' },
                                                { nilai: 'CV.', label: 'Badan Hukum' },
                                            ].map((s) => (
                                                <div key={s.label} className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5 text-center">
                                                    <div className="text-2xl font-extrabold mb-1 text-white">{s.nilai}</div>
                                                    <div className="text-slate-400 text-xs font-medium">{s.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Teks Kanan */}
                            <div className="flex-1">
                                <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                    Tentang Kami
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-5 leading-tight">
                                    Konveksi Profesional dengan Kapasitas Produksi Besar
                                </h2>
                                <p className="text-slate-500 text-base leading-relaxed mb-6">
                                    <strong className="text-slate-700">KonveksiKini</strong> berdiri sejak tahun 2018 sebagai unit usaha konveksi yang bergerak di bidang produksi seragam, jas almamater, kaos partai, dan pakaian kerja skala besar. Kami melayani klien dari segmen institusi pendidikan, pemerintahan, partai politik, dan korporasi.
                                </p>
                                <p className="text-slate-500 text-base leading-relaxed mb-8">
                                    Dengan fasilitas produksi modern dan tim yang berpengalaman, kami mampu mengerjakan pesanan dalam jumlah besar dengan standar kualitas yang konsisten. Setiap produk melewati proses quality control ketat sebelum sampai ke tangan pelanggan.
                                </p>

                                <ul className="space-y-3 mb-8">
                                    {[
                                        'Berbadan hukum resmi (CV / PT) dan memiliki NPWP aktif',
                                        'Kapasitas produksi hingga 5.000 pcs per bulan',
                                        'Workshop seluas 500 m² dengan mesin jahit industri modern',
                                        'Tim desainer berpengalaman siap membantu visualisasi produk',
                                        'Melayani pengiriman ke seluruh Indonesia',
                                    ].map((poin) => (
                                        <li key={poin} className="flex items-start gap-3 text-slate-600 text-sm">
                                            <IconCheckCircle />
                                            <span>{poin}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href={linkWA}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200"
                                >
                                    Pelajari Lebih Lanjut
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                    </svg>
                                </a>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ========================================
                    LAYANAN
                ======================================== */}
                <section id="layanan" className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200/60">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-14">
                            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                Layanan Kami
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
                                Spesialisasi Produk
                            </h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
                                Empat lini produk unggulan yang kami kuasai dengan standar kualitas dan pengerjaan terbaik.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                            {layanan.map((item, idx) => (
                                <div
                                    key={item.id}
                                    id={item.id}
                                    className="group relative bg-white rounded-3xl p-7 shadow-sm border border-slate-200/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="absolute top-5 right-5 text-4xl font-black text-slate-200 select-none pointer-events-none">
                                        {String(idx + 1).padStart(2, '0')}
                                    </div>
                                    <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full mb-5 ${item.warnaBadge}`}>
                                        {item.badge}
                                    </span>
                                    <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-blue-600 mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-3">{item.judul}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{item.deskripsi}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================
                    KEUNGGULAN
                ======================================== */}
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
                                Enam pilar utama yang menjadikan kami mitra konveksi terpercaya ribuan klien di seluruh Indonesia.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
                            {fitur.map((item) => (
                                <div
                                    key={item.id}
                                    id={item.id}
                                    className="group text-center p-6 rounded-3xl border border-slate-200/80 hover:border-slate-300 hover:shadow-lg transition-all duration-300 cursor-default"
                                >
                                    <div className={`w-14 h-14 mx-auto ${item.bg} rounded-2xl flex items-center justify-center ${item.warna} mb-4 group-hover:scale-105 transition-transform duration-300`}>
                                        {item.icon}
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-800 mb-2">{item.judul}</h3>
                                    <p className="text-slate-500 text-xs leading-relaxed">{item.deskripsi}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================
                    PORTOFOLIO
                ======================================== */}
                <section id="portofolio" className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200/60">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-8">
                            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                Hasil Karya Kami
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
                                Portofolio Produksi
                            </h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
                                Beberapa contoh hasil produksi terbaik kami untuk berbagai klien dari seluruh Indonesia.
                            </p>
                        </div>

                        {/* Tombol Navigasi Kiri & Kanan (Hanya Muncul Jika Ada Data) */}
                        {portfolios.length > 0 && (
                            <div className="flex justify-end gap-3 mb-6">
                                <button
                                    onClick={scrollLeft}
                                    className="w-11 h-11 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all"
                                    aria-label="Geser ke kiri"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                    </svg>
                                </button>
                                <button
                                    onClick={scrollRight}
                                    className="w-11 h-11 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all"
                                    aria-label="Geser ke kanan"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                    </svg>
                                </button>
                            </div>
                        )}

                        {/* Area Scroll Horizontal */}
                        <div 
                            ref={scrollContainerRef}
                            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scroll-smooth" 
                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            {portfolios.length === 0 ? (
                                <div className="w-full text-center py-12 border-2 border-dashed border-slate-200 rounded-3xl">
                                    <p className="text-slate-500">Belum ada portofolio yang diunggah.</p>
                                </div>
                            ) : (
                                portfolios.map((item) => (
                                    <div
                                        key={item.id}
                                        id={`porto-${item.id}`}
                                        className="group relative overflow-hidden rounded-2xl shadow-sm border border-slate-200 bg-white hover:shadow-xl transition-all duration-300 min-w-[280px] sm:min-w-[320px] lg:min-w-[360px] flex-shrink-0 snap-center"
                                    >
                                        <div className="overflow-hidden bg-slate-100">
                                            <img
                                                src={item.gambar}
                                                alt={item.judul}
                                                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full mb-2">
                                                {item.kategori}
                                            </span>
                                            <h3 className="text-base font-bold text-slate-800 line-clamp-1">{item.judul}</h3>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* CTA Minta Katalog */}
                        <div className="text-center mt-4">
                            <a
                                href={linkWA}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold rounded-xl transition-all duration-200"
                            >
                                Minta Katalog Lengkap
                                <IconWA />
                            </a>
                        </div>
                    </div>
                </section>

                {/* ========================================
                    ALUR PEMESANAN
                ======================================== */}
                <section id="cara-pesan" className="py-20 lg:py-28 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-16">
                            <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                Cara Pesan
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
                                Alur Pemesanan Mudah
                            </h2>
                            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
                                Proses pemesanan yang transparan dan mudah dipahami, hanya dalam 4 langkah sederhana.
                            </p>
                        </div>

                        <div className="relative">
                            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-slate-200" aria-hidden="true" />

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                {alurPemesanan.map((item, idx) => (
                                    <div key={item.step} className="relative text-center">
                                        <div className="relative w-16 h-16 mx-auto mb-6">
                                            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-md bg-blue-600">
                                                {item.ikon}
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border-2 border-blue-600 rounded-full flex items-center justify-center text-blue-700 text-xs font-black">
                                                {idx + 1}
                                            </div>
                                        </div>
                                        <h3 className="text-base font-bold text-slate-800 mb-3">{item.judul}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{item.deskripsi}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="text-center mt-14">
                            <p className="text-slate-500 mb-5">Siap memulai? Hubungi kami sekarang untuk langkah pertama.</p>
                            <a
                                href={linkWA}
                                id="btn-cta-cara-pesan"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-base rounded-2xl shadow-lg transition-all duration-200"
                            >
                                <IconWA />
                                Mulai Konsultasi Sekarang
                            </a>
                        </div>
                    </div>
                </section>

                {/* ========================================
                    TESTIMONI
                ======================================== */}
                <section id="testimoni" className="py-20 lg:py-28 bg-slate-900 border-t border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-14">
                            <span className="inline-block px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                Kata Klien Kami
                            </span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
                                Testimoni Pelanggan
                            </h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                Kepuasan pelanggan adalah prioritas utama kami. Berikut apa yang mereka katakan.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                            {testimoni.map((item) => (
                                <div
                                    key={item.id}
                                    id={item.id}
                                    className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-7 hover:bg-slate-800 transition-all duration-300"
                                >
                                    <div className="mb-5">
                                        <IconQuote />
                                    </div>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                                        "{item.pesan}"
                                    </p>
                                    <div className="flex items-center gap-1 mb-4">
                                        {Array.from({ length: item.bintang }).map((_, i) => (
                                            <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <div className="border-t border-slate-700/80 pt-4">
                                        <p className="text-white font-semibold text-sm">{item.nama}</p>
                                        <p className="text-blue-400 text-xs mt-0.5">{item.instansi}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================
                    FAQ
                ======================================== */}
                <section id="faq" className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200/60">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-14">
                            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                                FAQ
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
                                Pertanyaan yang Sering Diajukan
                            </h2>
                            <p className="text-slate-500 text-lg leading-relaxed">
                                Tidak menemukan jawaban yang Anda cari? Langsung hubungi kami via WhatsApp.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {faqData.map((item) => (
                                <FaqItem key={item.id} item={item} />
                            ))}
                        </div>

                        <div className="text-center mt-10">
                            <a
                                href={linkWA}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-xl shadow-md transition-all duration-200"
                            >
                                <IconWA />
                                Tanya Langsung via WhatsApp
                            </a>
                        </div>
                    </div>
                </section>

                {/* ========================================
                    CTA BANNER
                ======================================== */}
                <section className="py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-blue-600 rounded-3xl p-10 lg:p-14 text-center shadow-xl">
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
                                className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-base rounded-2xl shadow-lg transition-all duration-200"
                            >
                                <IconWA />
                                Konsultasi Gratis via WA
                            </a>
                        </div>
                    </div>
                </section>

                {/* ========================================
                    FOOTER
                ======================================== */}
                <footer id="kontak" className="bg-slate-900 text-slate-400">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

                            {/* Brand */}
                            <div className="md:col-span-1">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5.5L2 7l3 2 1-1.5V20h12V7.5L19 9l3-2-3.5-4H14s-.5 2-2.5 2S9 3 9 3Z" />
                                        </svg>
                                    </div>
                                    <span className="text-white font-extrabold text-lg">KonveksiKini</span>
                                </div>
                                <p className="text-sm leading-relaxed text-slate-400 mb-4">
                                    Mitra konveksi terpercaya untuk seragam, jas almamater, kaos partai, dan jaket. Kualitas premium, harga pabrik langsung.
                                </p>
                                <p className="text-xs text-slate-500">Berdiri sejak 2018 · CV. KonveksiKini Indonesia</p>
                            </div>

                            {/* Layanan */}
                            <div>
                                <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Layanan</h4>
                                <ul className="space-y-2 text-sm">
                                    {['Jas Almamater', 'Seragam PDH / PDL', 'Kaos Partai', 'Jaket / Wearpack', 'Seragam Perusahaan'].map((l) => (
                                        <li key={l}>
                                            <a href={linkWA} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                                                {l}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Navigasi */}
                            <div>
                                <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Navigasi</h4>
                                <ul className="space-y-2 text-sm">
                                    {navItems.map((item) => (
                                        <li key={item.label}>
                                            <a href={item.href} className="hover:text-blue-400 transition-colors">
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Kontak */}
                            <div>
                                <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Hubungi Kami</h4>
                                <ul className="space-y-3 text-sm mb-6">
                                    <li className="flex items-start gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                        </svg>
                                        <div>
                                            <span>Jl. Pahlawan No. 123, Malang, Jawa Timur, 65119</span>
                                            <a href="https://maps.app.goo.gl/" target="_blank" rel="noopener noreferrer" className="block text-blue-400 hover:text-blue-300 mt-1 text-xs underline">
                                                Lihat di Google Maps
                                            </a>
                                        </div>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-green-400 flex-shrink-0"><IconWA /></span>
                                        <a href={linkWA} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                                            +62 812-3456-7890
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                        </svg>
                                        <a href="mailto:info@konveksikini.id" className="hover:text-blue-400 transition-colors">
                                            info@konveksikini.id
                                        </a>
                                    </li>
                                </ul>

                                <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-widest">Jam Operasional</h4>
                                <div className="text-sm text-slate-400 space-y-1.5">
                                    <div className="flex justify-between"><span>Senin - Jumat</span> <span className="text-slate-300">08:00 - 17:00</span></div>
                                    <div className="flex justify-between"><span>Sabtu</span> <span className="text-slate-300">08:00 - 14:00</span></div>
                                    <div className="flex justify-between text-red-400"><span>Minggu</span> <span>Tutup</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                            <p>&#169; {new Date().getFullYear()} <Link className="hover:text-slate-300 transition-colors cursor-default" href={route('login')}>KonveksiKini</Link>. Seluruh hak cipta dilindungi undang-undang.</p>
                            <p className="flex items-center gap-1">
                                Dibuat dengan <span className="text-red-400">&#9829;</span> untuk mitra bisnis Indonesia
                            </p>
                        </div>
                    </div>
                </footer>

                {/* ========================================
                    FLOATING WHATSAPP BUTTON
                ======================================== */}
                <a
                    href={linkWA}
                    id="btn-wa-floating"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Hubungi kami via WhatsApp"
                    className="fixed bottom-6 right-6 z-[999] w-14 h-14 bg-green-500 hover:bg-green-400 text-white rounded-full shadow-xl flex items-center justify-center transform hover:scale-105 transition-all duration-200"
                >
                    <IconWA size="lg" />
                </a>

            </div>
        </>
    );
}