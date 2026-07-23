<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Setting;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // Section: Hero
            ['key' => 'hero_badge', 'value' => 'Terpercaya Sejak 2018'],
            ['key' => 'hero_title', 'value' => 'Solusi Konveksi Seragam & Jas Almamater Partai Besar'],
            ['key' => 'hero_description', 'value' => 'Mitra produksi seragam profesional untuk instansi, universitas, perusahaan, dan partai politik. Kualitas premium, harga pabrik, pengerjaan tepat waktu.'],

            // Section: Tentang Kami
            ['key' => 'about_title', 'value' => 'Konveksi Profesional dengan Kapasitas Produksi Besar'],
            ['key' => 'about_description_1', 'value' => 'KonveksiKini berdiri sejak tahun 2018 sebagai unit usaha konveksi yang bergerak di bidang produksi seragam, jas almamater, kaos partai, dan pakaian kerja skala besar. Kami melayani klien dari segmen institusi pendidikan, pemerintahan, partai politik, dan korporasi.'],
            ['key' => 'about_description_2', 'value' => 'Dengan fasilitas produksi modern dan tim yang berpengalaman, kami mampu mengerjakan pesanan dalam jumlah besar dengan standar kualitas yang konsisten. Setiap produk melewati proses quality control ketat sebelum sampai ke tangan pelanggan.'],

            // Section: Kontak & Footer
            ['key' => 'contact_wa', 'value' => '6281234567890'],
            ['key' => 'contact_email', 'value' => 'info@konveksikini.id'],
            ['key' => 'contact_address', 'value' => 'Jl. Pahlawan No. 123, Malang, Jawa Timur, 65119'],
            ['key' => 'contact_maps_link', 'value' => 'https://maps.app.goo.gl/'],
        ];

        foreach ($settings as $setting) {
            Setting::create($setting);
        }
    }
}