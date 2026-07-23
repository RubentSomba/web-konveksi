<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index()
    {
        $settings = Setting::pluck('value', 'key')->toArray();

        return Inertia::render('Admin/Setting/Index', [
            'settings' => $settings
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->except(['_token', '_method']);
        
        // 1. Cek apakah ada upload gambar background baru
        if ($request->hasFile('hero_bg')) {
            $path = $request->file('hero_bg')->store('settings', 'public');
            $data['hero_bg'] = '/storage/' . $path;
        } else {
            // Jika tidak ada gambar baru, jangan hapus gambar lama
            unset($data['hero_bg']);
        }

        // 2. Simpan atau perbarui semua data setting
        foreach ($data as $key => $value) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        return redirect()->back()->with('success', 'Pengaturan Web berhasil diperbarui!');
    }
}