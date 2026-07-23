import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, faqs }) {
    const { flash } = usePage().props;

    const defaultForm = { pertanyaan: '', jawaban: '', urutan: 0 };
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm(defaultForm);

    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const handleEdit = (item) => {
        setIsEditing(true);
        setEditId(item.id);
        setData({
            pertanyaan: item.pertanyaan,
            jawaban: item.jawaban,
            urutan: item.urutan,
        });
        clearErrors();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditId(null);
        reset();
        clearErrors();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('admin.faqs.update', editId), {
                onSuccess: () => handleCancelEdit(),
            });
        } else {
            post(route('admin.faqs.store'), {
                onSuccess: () => reset(),
            });
        }
    };

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus FAQ ini?')) {
            router.delete(route('admin.faqs.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-bold text-xl text-slate-800 leading-tight">Kelola FAQ (Pertanyaan Umum)</h2>}
        >
            <Head title="Kelola FAQ - Admin" />

            <div className="py-12 bg-slate-100 min-h-screen">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8 space-y-8">

                    {/* Flash Message */}
                    {flash?.success && (
                        <div className="bg-green-50 border border-green-200 text-green-700 px-5 py-3 rounded-2xl text-sm font-medium">
                            ✓ {flash.success}
                        </div>
                    )}

                    {/* =============================== */}
                    {/* FORM TAMBAH / EDIT              */}
                    {/* =============================== */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className={`w-3 h-3 rounded-full ${isEditing ? 'bg-amber-500' : 'bg-blue-600'}`} />
                            {isEditing ? 'Edit FAQ' : 'Tambah FAQ Baru'}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Pertanyaan */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Pertanyaan</label>
                                <input
                                    type="text"
                                    value={data.pertanyaan}
                                    onChange={(e) => setData('pertanyaan', e.target.value)}
                                    placeholder="Contoh: Berapa minimal order (MOQ) untuk setiap produk?"
                                    className="w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-sm"
                                />
                                {errors.pertanyaan && <p className="text-red-500 text-xs mt-1">{errors.pertanyaan}</p>}
                            </div>

                            {/* Jawaban */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jawaban</label>
                                <textarea
                                    rows={4}
                                    value={data.jawaban}
                                    onChange={(e) => setData('jawaban', e.target.value)}
                                    placeholder="Tuliskan jawaban lengkap di sini..."
                                    className="w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-sm"
                                />
                                {errors.jawaban && <p className="text-red-500 text-xs mt-1">{errors.jawaban}</p>}
                            </div>

                            {/* Urutan */}
                            <div className="max-w-xs">
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                    Urutan Tampil <span className="font-normal text-slate-400">(angka kecil = tampil duluan)</span>
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    value={data.urutan}
                                    onChange={(e) => setData('urutan', parseInt(e.target.value) || 0)}
                                    className="w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-sm"
                                />
                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`px-6 py-3 text-white font-bold text-sm rounded-xl transition-all shadow-md ${isEditing ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                                >
                                    {processing ? 'Menyimpan...' : (isEditing ? 'Simpan Perubahan' : 'Tambah FAQ')}
                                </button>
                                {isEditing && (
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm rounded-xl transition-all"
                                    >
                                        Batal
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* =============================== */}
                    {/* DAFTAR FAQ                      */}
                    {/* =============================== */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6">
                            Daftar FAQ Terpasang
                            <span className="ml-2 text-sm font-normal text-slate-400">({faqs.length} data)</span>
                        </h3>

                        {faqs.length === 0 ? (
                            <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
                                <p className="text-slate-400 text-sm">Belum ada FAQ. Tambahkan di form atas.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {faqs.map((item, idx) => (
                                    <div
                                        key={item.id}
                                        className={`flex flex-col sm:flex-row sm:items-start gap-4 p-5 rounded-2xl border transition-colors ${isEditing && editId === item.id ? 'border-amber-300 bg-amber-50' : 'border-slate-200 bg-slate-50 hover:bg-white'}`}
                                    >
                                        {/* Nomor */}
                                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center">
                                            {idx + 1}
                                        </div>

                                        {/* Isi */}
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-slate-800 text-sm mb-1.5">{item.pertanyaan}</p>
                                            <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{item.jawaban}</p>
                                            <span className="inline-block mt-2 text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                                                Urutan: {item.urutan}
                                            </span>
                                        </div>

                                        {/* Tombol Aksi */}
                                        <div className="flex gap-2 flex-shrink-0 sm:flex-col">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-600 font-semibold text-xs rounded-xl transition-colors border border-amber-200 whitespace-nowrap"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs rounded-xl transition-colors border border-rose-200 whitespace-nowrap"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
