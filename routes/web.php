<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\SettingController;
use App\Models\Portfolio;
use App\Models\Setting;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route Halaman Utama (Public)
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'portfolios' => Portfolio::latest()->get(),
        'settings' => Setting::pluck('value', 'key')->toArray(), 
    ]);
});

// Route Admin Panel
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    // Portofolio
    Route::get('/admin/portfolios', [PortfolioController::class, 'index'])->name('admin.portfolios.index');
    Route::post('/admin/portfolios', [PortfolioController::class, 'store'])->name('admin.portfolios.store');
    Route::post('/admin/portfolios/{portfolio}', [PortfolioController::class, 'update'])->name('admin.portfolios.update');
    Route::delete('/admin/portfolios/{portfolio}', [PortfolioController::class, 'destroy'])->name('admin.portfolios.destroy');

    // Pengaturan Web (Setting)
    Route::get('/admin/settings', [SettingController::class, 'index'])->name('admin.settings.index');
    Route::post('/admin/settings', [SettingController::class, 'update'])->name('admin.settings.update');
});

// Route Profile User
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';