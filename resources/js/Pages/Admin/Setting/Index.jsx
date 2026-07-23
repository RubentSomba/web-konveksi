import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, settings }) {
    const { data, setData, post, processing } = useForm({
        hero_badge: settings.hero_badge || '',
        hero_title: settings.hero_title || '',
        hero_description: settings.hero_description || '',
        hero_bg: null, // Untuk upload gambar baru
        about_title: settings.about_title || '',
        about_description_1: settings.about_description_1 || '',
        about_description_2: settings.about_description_2 || '',
        contact_wa: settings.contact_wa || '',
        contact_email: settings.contact_email || '',
        contact_address: settings.contact_address || '',
        contact_maps_link: settings.contact_maps_link || '',
        hours_weekday: settings.hours_weekday || '08:00 - 17:00',
        hours_saturday: settings.hours_saturday || '08:00 - 14:00',
        hours_sunday: settings.hours_sunday || 'Tutup',
    });

    const [previewBg, setPreviewBg] = useState(settings.hero_bg || '/images/hero_beranda.jpg');

    const handleBgChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('hero_bg', file);
            setPreviewBg(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.settings.update'), {
            forceFormData: true, // Wajib agar file gambar bisa terkirim
            preserveScroll: true
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-bold text-xl text-slate-800 leading-tight">Pengaturan Teks & Gambar Website</h2>}
        >
            <Head title="Pengaturan Web - Admin" />

            <div className="py-12 bg-slate-100 min-h-screen">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        {/* Section: Beranda / Hero */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 border-b pb-4">
                                Bagian Beranda (Hero)
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Foto Background Beranda</label>
                                    <input 
                                        type="file" 
                                        accept="image/*" 
                                        onChange={handleBgChange} 
                                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-3" 
                                    />
                                    <p className="text-xs text-slate-500 mb-2">Preview Background Saat Ini:</p>
                                    <img src={previewBg} alt="Preview Background" className="w-full h-32 object-cover rounded-xl border border-slate-200" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1 mt-4">Teks Badge Kecil</label>
                                    <input type="text" value={data.hero_badge} onChange={(e) => setData('hero_badge', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Headline Utama (Judul Besar)</label>
                                    <textarea rows="2" value={data.hero_title} onChange={(e) => setData('hero_title', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Deskripsi Singkat (Paragraf)</label>
                                    <textarea rows="3" value={data.hero_description} onChange={(e) => setData('hero_description', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Section: Tentang Kami */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 border-b pb-4">
                                Bagian Tentang Kami
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Judul Tentang Kami</label>
                                    <input type="text" value={data.about_title} onChange={(e) => setData('about_title', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Paragraf Pertama</label>
                                    <textarea rows="4" value={data.about_description_1} onChange={(e) => setData('about_description_1', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Paragraf Kedua</label>
                                    <textarea rows="4" value={data.about_description_2} onChange={(e) => setData('about_description_2', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Section: Kontak & Footer */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 border-b pb-4">
                                Data Kontak & Alamat
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Nomor WhatsApp (Gunakan Format 628...)</label>
                                    <input type="text" value={data.contact_wa} onChange={(e) => setData('contact_wa', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Alamat Email Resmi</label>
                                    <input type="email" value={data.contact_email} onChange={(e) => setData('contact_email', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Alamat Lengkap (Tampil di Footer)</label>
                                    <textarea rows="2" value={data.contact_address} onChange={(e) => setData('contact_address', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Tautan Google Maps</label>
                                    <input type="text" value={data.contact_maps_link} onChange={(e) => setData('contact_maps_link', e.target.value)} className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm" />
                                </div>
                            </div>
                        </div>

                        {/* Section: Jam Operasional */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 border-b pb-4">
                                Jam Operasional
                            </h3>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Senin – Jumat</label>
                                        <input
                                            type="text"
                                            value={data.hours_weekday}
                                            onChange={(e) => setData('hours_weekday', e.target.value)}
                                            placeholder="cth: 08:00 - 17:00"
                                            className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Sabtu</label>
                                        <input
                                            type="text"
                                            value={data.hours_saturday}
                                            onChange={(e) => setData('hours_saturday', e.target.value)}
                                            placeholder="cth: 08:00 - 14:00"
                                            className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Minggu</label>
                                        <input
                                            type="text"
                                            value={data.hours_sunday}
                                            onChange={(e) => setData('hours_sunday', e.target.value)}
                                            placeholder="cth: Tutup"
                                            className="w-full rounded-xl border-slate-300 focus:border-blue-500 text-sm"
                                        />
                                    </div>
                                </div>
                                <p className="text-xs text-slate-400">Teks ini akan tampil di Footer halaman utama. Isi sesuai kebutuhan (cth: 08:00 - 17:00 WIB atau Tutup).</p>
                            </div>
                        </div>

                        {/* Tombol Simpan */}
                        <div className="sticky bottom-0 bg-slate-50 py-4 border-t border-slate-200 text-right">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-all"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}