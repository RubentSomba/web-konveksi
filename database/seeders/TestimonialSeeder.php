<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    public function run(): void
    {
        $testimonials = [
            [
                'nama' => 'Budi Santoso',
                'instansi' => 'PT Nusantara Jaya',
                'pesan' => 'Hasil seragam PDH sangat memuaskan, bahan adem dan jahitan sangat rapi. Pengerjaan juga selesai lebih cepat dari estimasi.',
                'bintang' => 5,
                'urutan' => 1,
            ],
            [
                'nama' => 'Dr. Ahmad Fauzi, M.Si.',
                'instansi' => 'Universitas Brawijaya',
                'pesan' => 'Jas almamater untuk ribuan mahasiswa baru selesai tepat waktu dengan kualitas bordir logo dan bahan furing yang sangat presisi.',
                'bintang' => 5,
                'urutan' => 2,
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::firstOrCreate(
                ['nama' => $testimonial['nama'], 'instansi' => $testimonial['instansi']],
                $testimonial
            );
        }
    }
}
