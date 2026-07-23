<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = [
        'nama',
        'instansi',
        'pesan',
        'bintang',
        'urutan',
    ];

    // Default ordering by urutan ASC, lalu id ASC
    protected static function booted(): void
    {
        static::creating(function ($model) {
            if (is_null($model->urutan)) {
                $model->urutan = 0;
            }
        });
    }
}
