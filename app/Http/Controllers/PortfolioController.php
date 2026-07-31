<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PortfolioController extends Controller
{
    public function index()
    {
        $portfolios = Portfolio::latest()->get();
        $categories = \App\Models\Category::all();
        return Inertia::render('Admin/Portfolio/Index', [
            'portfolios' => $portfolios,
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'gambar' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $path = $request->file('gambar')->store('portfolios', 'public');

        Portfolio::create([
            'judul' => $request->judul,
            'kategori' => $request->kategori,
            'gambar' => '/storage/' . $path,
        ]);

        return redirect()->back()->with('success', 'Portofolio berhasil ditambahkan!');
    }

    public function update(Request $request, Portfolio $portfolio)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048', // Gambar boleh kosong jika tidak ingin diganti
        ]);

        $data = [
            'judul' => $request->judul,
            'kategori' => $request->kategori,
        ];

        if ($request->hasFile('gambar')) {
            $oldPath = str_replace('/storage/', '', $portfolio->gambar);
            if (Storage::disk('public')->exists($oldPath)) {
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('gambar')->store('portfolios', 'public');
            $data['gambar'] = '/storage/' . $path;
        }

        $portfolio->update($data);

        return redirect()->back()->with('success', 'Data portofolio berhasil diperbarui!');
    }

    public function destroy(Portfolio $portfolio)
    {
        $filePath = str_replace('/storage/', '', $portfolio->gambar);
        if (Storage::disk('public')->exists($filePath)) {
            Storage::disk('public')->delete($filePath);
        }

        $portfolio->delete();

        return redirect()->back()->with('success', 'Portofolio berhasil dihapus!');
    }
}