<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'hero_badge' => 'Pabrik Konveksi Terpercaya',
            'hero_title' => 'Solusi Konveksi Seragam & Jas Almamater Partai Besar',
            'hero_description' => 'Kami adalah mitra manufaktur terbaik untuk kebutuhan seragam, jas almamater, dan pakaian dinas dengan kapasitas produksi besar, kualitas terjamin, dan harga pabrik.',
            'about_title' => 'Pabrik Konveksi Berpengalaman & Terpercaya',
            'about_description_1' => 'KonveksiKini hadir sebagai solusi kebutuhan seragam perusahaan, instansi, dan kampus. Kami didukung oleh mesin jahit modern dan tenaga ahli profesional.',
            'about_description_2' => 'Komitmen kami adalah memberikan hasil jahitan yang presisi, tepat waktu, dan bergaransi.',
            'contact_address' => 'Jl. Pahlawan No. 123, Malang, Jawa Timur, 65119',
            'contact_wa' => '6281234567890',
            'contact_email' => 'info@konveksikini.id',
            'hours_weekday' => '08:00 - 17:00',
            'hours_saturday' => '08:00 - 14:00',
            'hours_sunday' => 'Tutup',
        ];

        foreach ($settings as $key => $value) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }
    }
}