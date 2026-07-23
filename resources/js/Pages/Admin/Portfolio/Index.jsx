import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, portfolios }) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        judul: '',
        kategori: 'Jas Almamater',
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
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

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus portofolio ini?')) {
            router.delete(route('admin.portfolios.destroy', id));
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
                    
                    {/* Form Upload / Edit */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className={`w-3 h-3 rounded-full ${isEditing ? 'bg-amber-500' : 'bg-blue-600'}`}></span>
                            {isEditing ? 'Edit Portofolio' : 'Tambah Portofolio Baru'}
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
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Kategori</label>
                                    <select
                                        value={data.kategori}
                                        onChange={(e) => setData('kategori', e.target.value)}
                                        className="w-full rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-sm"
                                    >
                                        <option value="Jas Almamater">Jas Almamater</option>
                                        <option value="Seragam PDH">Seragam PDH</option>
                                        <option value="Seragam PDL">Seragam PDL</option>
                                        <option value="Kaos Partai">Kaos Partai</option>
                                        <option value="Jaket">Jaket / Wearpack</option>
                                    </select>
                                    {errors.kategori && <p className="text-red-500 text-xs mt-1">{errors.kategori}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    {isEditing ? 'Ganti Foto (Opsional)' : 'Upload Foto Hasil Jahitan'}
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                                {errors.gambar && <p className="text-red-500 text-xs mt-1">{errors.gambar}</p>}

                                {preview && (
                                    <div className="mt-4">
                                        <p className="text-xs text-slate-500 mb-2">Preview Gambar:</p>
                                        <img src={preview} alt="Preview" className="w-48 h-32 object-cover rounded-xl border border-slate-200" />
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`px-6 py-3 text-white font-bold text-sm rounded-xl transition-all shadow-md ${isEditing ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                                >
                                    {processing ? 'Menyimpan...' : (isEditing ? 'Simpan Perubahan' : 'Simpan Portofolio')}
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

                    {/* Daftar Portofolio */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-6">Daftar Portofolio Terpasang</h3>

                        {portfolios.length === 0 ? (
                            <p className="text-slate-500 text-sm italic">Belum ada portofolio di database.</p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {portfolios.map((item) => (
                                    <div key={item.id} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 flex flex-col justify-between">
                                        <div>
                                            <img src={item.gambar} alt={item.judul} className="w-full h-40 object-cover" />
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
                                                onClick={() => handleDelete(item.id)}
                                                className="flex-1 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs rounded-xl transition-colors border border-rose-200"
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