<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\Admin\CategoryController;
use App\Models\Portfolio;
use App\Models\Setting;
use App\Models\Testimonial;
use App\Models\Faq;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route Halaman Utama (Public)
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin'     => Route::has('login'),
        'canRegister'  => Route::has('register'),
        'portfolios'   => Portfolio::latest()->get(),
        'settings'     => Setting::pluck('value', 'key')->toArray(),
        'testimonials' => Testimonial::orderBy('urutan')->orderBy('id')->get(),
        'faqs'         => Faq::orderBy('urutan')->orderBy('id')->get(),
        'categories'   => \App\Models\Category::all(),
    ]);
});

// Route Public FAQ Page
Route::get('/faq', [FaqController::class, 'publicIndex'])->name('faq.public');

// Route Admin Panel
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard', [
            'stats' => [
                'portfolio'   => Portfolio::count(),
                'testimonial' => Testimonial::count(),
                'faq'         => Faq::count(),
                'category'    => \App\Models\Category::count(),
            ],
        ]);
    })->name('dashboard');

    // Kategori Portofolio
    Route::get('/admin/categories', [CategoryController::class, 'index'])->name('admin.categories.index');
    Route::post('/admin/categories', [CategoryController::class, 'store'])->name('admin.categories.store');
    Route::put('/admin/categories/{category}', [CategoryController::class, 'update'])->name('admin.categories.update');
    Route::delete('/admin/categories/{category}', [CategoryController::class, 'destroy'])->name('admin.categories.destroy');

    // Portofolio
    Route::get('/admin/portfolios', [PortfolioController::class, 'index'])->name('admin.portfolios.index');
    Route::post('/admin/portfolios', [PortfolioController::class, 'store'])->name('admin.portfolios.store');
    Route::post('/admin/portfolios/{portfolio}', [PortfolioController::class, 'update'])->name('admin.portfolios.update');
    Route::delete('/admin/portfolios/{portfolio}', [PortfolioController::class, 'destroy'])->name('admin.portfolios.destroy');

    // Pengaturan Web (Setting)
    Route::get('/admin/settings', [SettingController::class, 'index'])->name('admin.settings.index');
    Route::post('/admin/settings', [SettingController::class, 'update'])->name('admin.settings.update');

    // Testimoni
    Route::get('/admin/testimonials', [TestimonialController::class, 'index'])->name('admin.testimonials.index');
    Route::post('/admin/testimonials', [TestimonialController::class, 'store'])->name('admin.testimonials.store');
    Route::put('/admin/testimonials/{testimonial}', [TestimonialController::class, 'update'])->name('admin.testimonials.update');
    Route::delete('/admin/testimonials/{testimonial}', [TestimonialController::class, 'destroy'])->name('admin.testimonials.destroy');

    // FAQ
    Route::get('/admin/faqs', [FaqController::class, 'index'])->name('admin.faqs.index');
    Route::post('/admin/faqs', [FaqController::class, 'store'])->name('admin.faqs.store');
    Route::put('/admin/faqs/{faq}', [FaqController::class, 'update'])->name('admin.faqs.update');
    Route::delete('/admin/faqs/{faq}', [FaqController::class, 'destroy'])->name('admin.faqs.destroy');
});

// Route Profile User
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';