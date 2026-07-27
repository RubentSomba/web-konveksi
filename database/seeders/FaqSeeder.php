<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            [
                'pertanyaan' => 'Berapa minimal pemesanan (MOQ) di KonveksiKini?',
                'jawaban' => 'Minimal pemesanan untuk seragam dan jas almamater adalah 24 pcs (2 lusin) per desain.',
                'urutan' => 1,
            ],
            [
                'pertanyaan' => 'Berapa lama estimasi waktu produksi?',
                'jawaban' => 'Waktu produksi standar berkisar antara 14 hingga 21 hari kerja tergantung jumlah antrean dan rumitnya desain.',
                'urutan' => 2,
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::firstOrCreate(
                ['pertanyaan' => $faq['pertanyaan']],
                $faq
            );
        }
    }
}
