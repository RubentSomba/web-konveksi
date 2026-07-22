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
        return Inertia::render('Admin/Portfolio/Index', [
            'portfolios' => $portfolios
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