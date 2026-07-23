<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TestimonialController extends Controller
{
    public function index()
    {
        $testimonials = Testimonial::orderBy('urutan')->orderBy('id')->get();

        return Inertia::render('Admin/Testimonial/Index', [
            'testimonials' => $testimonials,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama'     => 'required|string|max:255',
            'instansi' => 'required|string|max:255',
            'pesan'    => 'required|string|max:1000',
            'bintang'  => 'required|integer|min:1|max:5',
            'urutan'   => 'nullable|integer|min:0',
        ]);

        Testimonial::create([
            'nama'     => $request->nama,
            'instansi' => $request->instansi,
            'pesan'    => $request->pesan,
            'bintang'  => $request->bintang,
            'urutan'   => $request->urutan ?? 0,
        ]);

        return redirect()->back()->with('success', 'Testimoni berhasil ditambahkan!');
    }

    public function update(Request $request, Testimonial $testimonial)
    {
        $request->validate([
            'nama'     => 'required|string|max:255',
            'instansi' => 'required|string|max:255',
            'pesan'    => 'required|string|max:1000',
            'bintang'  => 'required|integer|min:1|max:5',
            'urutan'   => 'nullable|integer|min:0',
        ]);

        $testimonial->update([
            'nama'     => $request->nama,
            'instansi' => $request->instansi,
            'pesan'    => $request->pesan,
            'bintang'  => $request->bintang,
            'urutan'   => $request->urutan ?? $testimonial->urutan,
        ]);

        return redirect()->back()->with('success', 'Testimoni berhasil diperbarui!');
    }

    public function destroy(Testimonial $testimonial)
    {
        $testimonial->delete();

        return redirect()->back()->with('success', 'Testimoni berhasil dihapus!');
    }
}
