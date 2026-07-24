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

    const [deleteItem, setDeleteItem] = useState(null);

    const handleDelete = (item) => {
        setDeleteItem(item);
    };

    const confirmDelete = () => {
        if (deleteItem) {
            router.delete(route('admin.faqs.destroy', deleteItem.id), {
                onFinish: () => setDeleteItem(null),
            });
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

                    {/* Form Create */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-blue-600" />
                            Tambah FAQ Baru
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
                                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md"
                                >
                                    {processing ? 'Menyimpan...' : 'Tambah FAQ'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* FAQ List */}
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
                                {faqs.map((item, idx) => {
                                    const isItemEditing = isEditing && editId === item.id;
                                    return (
                                        <div
                                            key={item.id}
                                            className={`flex flex-col sm:flex-row sm:items-start gap-4 p-5 rounded-2xl border transition-all duration-200 ${
                                                isItemEditing
                                                    ? 'border-2 border-amber-400 bg-amber-50/60 shadow-lg ring-4 ring-amber-400/20'
                                                    : 'border-slate-200 bg-slate-50 hover:bg-white'
                                            }`}
                                        >
                                            {/* Nomor */}
                                            <div className={`flex-shrink-0 w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center ${isItemEditing ? 'bg-amber-500 text-white shadow-sm' : 'bg-slate-200 text-slate-600'}`}>
                                                {idx + 1}
                                            </div>

                                            {/* Isi */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <p className="font-semibold text-slate-800 text-sm mb-1.5">{item.pertanyaan}</p>
                                                    {isItemEditing && (
                                                        <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md animate-pulse">
                                                            Sedang Diedit
                                                        </span>
                                                    )}
                                                </div>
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
                                                    onClick={() => handleDelete(item)}
                                                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs rounded-xl transition-colors border border-rose-200 whitespace-nowrap"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                </div>
            </div>

            {/* Modal Pop-up Edit FAQ */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-slate-200 text-left animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2.5">
                                <span className="w-3.5 h-3.5 rounded-full bg-amber-500" />
                                Edit FAQ (Pertanyaan Umum)
                            </h3>
                            <button
                                onClick={handleCancelEdit}
                                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Pertanyaan</label>
                                <input
                                    type="text"
                                    value={data.pertanyaan}
                                    onChange={(e) => setData('pertanyaan', e.target.value)}
                                    placeholder="Contoh: Berapa minimal order (MOQ) untuk setiap produk?"
                                    className="w-full rounded-xl border-slate-300 focus:border-amber-500 focus:ring-amber-500 text-sm"
                                />
                                {errors.pertanyaan && <p className="text-red-500 text-xs mt-1">{errors.pertanyaan}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jawaban</label>
                                <textarea
                                    rows={4}
                                    value={data.jawaban}
                                    onChange={(e) => setData('jawaban', e.target.value)}
                                    placeholder="Tuliskan jawaban lengkap di sini..."
                                    className="w-full rounded-xl border-slate-300 focus:border-amber-500 focus:ring-amber-500 text-sm"
                                />
                                {errors.jawaban && <p className="text-red-500 text-xs mt-1">{errors.jawaban}</p>}
                            </div>

                            <div className="max-w-xs">
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                    Urutan Tampil <span className="font-normal text-slate-400">(angka kecil = duluan)</span>
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    value={data.urutan}
                                    onChange={(e) => setData('urutan', parseInt(e.target.value) || 0)}
                                    className="w-full rounded-xl border-slate-300 focus:border-amber-500 focus:ring-amber-500 text-sm"
                                />
                            </div>

                            <div className="flex gap-3 pt-4 border-t border-slate-100 mt-6">
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-amber-500/20"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Konfirmasi Hapus Kustom */}
            {deleteItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center animate-in fade-in zoom-in duration-200">
                        <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-extrabold text-slate-900 mb-2">Konfirmasi Hapus</h3>
                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                            Apakah Anda yakin ingin menghapus FAQ <span className="font-bold text-slate-800">"{deleteItem.pertanyaan}"</span>? Data yang dihapus tidak dapat dikembalikan.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteItem(null)}
                                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl transition-colors shadow-md shadow-rose-600/20"
                            >
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
