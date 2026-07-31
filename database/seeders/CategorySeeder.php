<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Seragam PDH',
            'Seragam PDL',
            'Jas Almamater Kampus',
            'Jas Almamater Sekolah',
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate([
                'nama' => $cat,
            ]);
        }
    }
}
