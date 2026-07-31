<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FaqController extends Controller
{
    public function publicIndex()
    {
        $faqs = Faq::orderBy('urutan')->orderBy('id')->get();

        return Inertia::render('FaqPublic', [
            'faqs' => $faqs,
        ]);
    }

    public function index()
    {
        $faqs = Faq::orderBy('urutan')->orderBy('id')->get();

        return Inertia::render('Admin/Faq/Index', [
            'faqs' => $faqs,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'pertanyaan' => 'required|string|max:500',
            'jawaban'    => 'required|string|max:3000',
            'urutan'     => 'nullable|integer|min:0',
        ]);

        Faq::create([
            'pertanyaan' => $request->pertanyaan,
            'jawaban'    => $request->jawaban,
            'urutan'     => $request->urutan ?? 0,
        ]);

        return redirect()->back()->with('success', 'FAQ berhasil ditambahkan!');
    }

    public function update(Request $request, Faq $faq)
    {
        $request->validate([
            'pertanyaan' => 'required|string|max:500',
            'jawaban'    => 'required|string|max:3000',
            'urutan'     => 'nullable|integer|min:0',
        ]);

        $faq->update([
            'pertanyaan' => $request->pertanyaan,
            'jawaban'    => $request->jawaban,
            'urutan'     => $request->urutan ?? $faq->urutan,
        ]);

        return redirect()->back()->with('success', 'FAQ berhasil diperbarui!');
    }

    public function destroy(Faq $faq)
    {
        $faq->delete();

        return redirect()->back()->with('success', 'FAQ berhasil dihapus!');
    }
}
