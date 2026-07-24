import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, portfolios }) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        judul: '',
        kategori: '',
        gambar: null,
    });

    const [preview, setPreview] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('gambar', file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleEdit = (item) => {
        setIsEditing(true);
        setEditId(item.id);
        setData({
            judul: item.judul,
            kategori: item.kategori,
            gambar: null,
        });
        setPreview(item.gambar);
        clearErrors();
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditId(null);
        reset();
        setPreview(null);
        clearErrors();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEditing) {
            post(route('admin.portfolios.update', editId), {
                forceFormData: true,
                onSuccess: () => handleCancelEdit(),
            });
        } else {
            post(route('admin.portfolios.store'), {
                onSuccess: () => {
                    reset();
                    setPreview(null);
                },
            });
        }
    };

    const [deleteItem, setDeleteItem] = useState(null);

    const handleDelete = (item) => {
        setDeleteItem(item);
    };

    const confirmDelete = () => {
        if (deleteItem) {
            router.delete(route('admin.portfolios.destroy', deleteItem.id), {
                onFinish: () => setDeleteItem(null),
            });
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-bold text-xl text-slate-800 leading-tight">Kelola Portofolio Produksi</h2>}
        >
            <Head title="Kelola Portofolio - Admin" />

            <div className="py-12 bg-slate-100 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Form Upload Tambah Baru */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                            Tambah Portofolio Baru
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Judul Portofolio</label>
                                    <input
                                        type="text"
                                        value={data.judul}
                                        onChange={(e) => setData('judul', e.target.value)}
                                        placeholder="Contoh: Jas Almamater Kampus X"
                                        className="w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-sm"
                                    />
                                    {errors.judul && <p className="text-red-500 text-xs mt-1">{errors.judul}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Kategori Produk</label>
                                    <select
                                        value={data.kategori}
                                        onChange={(e) => setData('kategori', e.target.value)}
                                        required
                                        className="w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-sm"
                                    >
                                        <option value="" disabled>-- Pilih Kategori Produk --</option>
                                        <option value="Seragam PDH">Seragam PDH</option>
                                        <option value="Seragam PDL">Seragam PDL</option>
                                        <option value="Jas Almamater Kampus">Jas Almamater Kampus</option>
                                        <option value="Jas Almamater Sekolah">Jas Almamater Sekolah</option>
                                    </select>
                                    {errors.kategori && <p className="text-red-500 text-xs mt-1">{errors.kategori}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Unggah Foto Produk</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 border border-slate-200 rounded-xl cursor-pointer"
                                />
                                {errors.gambar && <p className="text-red-500 text-xs mt-1">{errors.gambar}</p>}
                            </div>

                            {preview && !isEditing && (
                                <div className="mt-4">
                                    <p className="text-xs font-semibold text-slate-500 mb-2">Pratinjau Foto:</p>
                                    <img src={preview} alt="Preview" className="h-40 object-cover rounded-2xl border border-slate-200 shadow-sm" />
                                </div>
                            )}

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md"
                                >
                                    {processing ? 'Menyimpan...' : 'Unggah Portofolio'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Daftar Portofolio */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6">Daftar Portofolio Terpasang</h3>

                        {portfolios.length === 0 ? (
                            <p className="text-slate-500 text-sm italic">Belum ada portofolio di database.</p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {portfolios.map((item) => {
                                    const isItemEditing = isEditing && editId === item.id;
                                    return (
                                        <div
                                            key={item.id}
                                            className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 ${
                                                isItemEditing
                                                    ? 'border-2 border-amber-400 bg-amber-50/60 shadow-lg ring-4 ring-amber-400/20'
                                                    : 'border border-slate-200 bg-slate-50 hover:border-slate-300'
                                            }`}
                                        >
                                            <div>
                                                <div className="relative">
                                                    <img src={item.gambar} alt={item.judul} className="w-full h-40 object-cover" />
                                                    {isItemEditing && (
                                                        <span className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-md animate-pulse">
                                                            Sedang Diedit
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="p-4">
                                                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full mb-1 inline-block">
                                                        {item.kategori}
                                                    </span>
                                                    <h4 className="text-sm font-bold text-slate-800 line-clamp-1">{item.judul}</h4>
                                                </div>
                                            </div>
                                            <div className="p-4 pt-0 flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="flex-1 py-2 bg-amber-50 hover:bg-amber-100 text-amber-600 font-semibold text-xs rounded-xl transition-colors border border-amber-200"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item)}
                                                    className="flex-1 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs rounded-xl transition-colors border border-rose-200"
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

            {/* Modal Pop-up Edit Portofolio */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-slate-200 text-left animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2.5">
                                <span className="w-3.5 h-3.5 rounded-full bg-amber-500" />
                                Edit Portofolio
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
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Judul Portofolio</label>
                                <input
                                    type="text"
                                    value={data.judul}
                                    onChange={(e) => setData('judul', e.target.value)}
                                    placeholder="Contoh: Jas Almamater Kampus X"
                                    className="w-full rounded-xl border-slate-300 focus:border-amber-500 focus:ring-amber-500 text-sm"
                                />
                                {errors.judul && <p className="text-red-500 text-xs mt-1">{errors.judul}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kategori Produk</label>
                                <select
                                    value={data.kategori}
                                    onChange={(e) => setData('kategori', e.target.value)}
                                    required
                                    className="w-full rounded-xl border-slate-300 focus:border-amber-500 focus:ring-amber-500 text-sm"
                                >
                                    <option value="" disabled>-- Pilih Kategori Produk --</option>
                                    <option value="Seragam PDH">Seragam PDH</option>
                                    <option value="Seragam PDL">Seragam PDL</option>
                                    <option value="Jas Almamater Kampus">Jas Almamater Kampus</option>
                                    <option value="Jas Almamater Sekolah">Jas Almamater Sekolah</option>
                                </select>
                                {errors.kategori && <p className="text-red-500 text-xs mt-1">{errors.kategori}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Ganti Foto (Opsional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100 border border-slate-200 rounded-xl cursor-pointer"
                                />
                                {errors.gambar && <p className="text-red-500 text-xs mt-1">{errors.gambar}</p>}
                            </div>

                            {preview && (
                                <div className="mt-3">
                                    <p className="text-xs font-semibold text-slate-500 mb-2">Pratinjau Foto:</p>
                                    <img src={preview} alt="Preview" className="h-36 object-cover rounded-2xl border border-slate-200 shadow-sm" />
                                </div>
                            )}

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
                            Apakah Anda yakin ingin menghapus portofolio <span className="font-bold text-slate-800">"{deleteItem.judul}"</span>? Data yang dihapus tidak dapat dikembalikan.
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