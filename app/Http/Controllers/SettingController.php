<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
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

        // 1. Jika ada upload gambar background baru, hapus file lama terlebih dahulu
        if ($request->hasFile('hero_bg')) {
            $oldSetting = Setting::where('key', 'hero_bg')->first();
            if ($oldSetting && $oldSetting->value) {
                $oldPath = str_replace('/storage/', '', $oldSetting->value);
                if (Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }
            $path = $request->file('hero_bg')->store('settings', 'public');
            $data['hero_bg'] = '/storage/' . $path;
        } else {
            // Jika tidak ada gambar baru, jangan sentuh nilai hero_bg yang sudah ada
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