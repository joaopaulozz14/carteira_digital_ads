<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\CertificadoController;
use App\Http\Controllers\CursoController;
use App\Http\Controllers\CategoriaController;
use App\Http\Controllers\AtividadeController;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\OnboardingController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/onboarding/curso', [OnboardingController::class, 'create'])->name('onboarding.curso');
    Route::post('/onboarding/curso', [OnboardingController::class, 'store'])->name('onboarding.curso.store');
});

Route::get('/dashboard', function () {
    if (Auth::user()->tipo === 'ADMIN') {
        return Inertia::render('Dashboard/Admin');
    }
    return Inertia::render('Dashboard/Aluno');
})->middleware(['auth', 'curso.definido'])->name('dashboard');

Route::middleware(['auth', 'curso.definido'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::resource('certificados', CertificadoController::class);
    Route::patch('/certificados/{certificado}/aprovar', [CertificadoController::class, 'aprovar'])->name('certificados.aprovar');
    Route::patch('/certificados/{certificado}/rejeitar', [CertificadoController::class, 'rejeitar'])->name('certificados.rejeitar');

    Route::resource('cursos', CursoController::class)->except('show');

    Route::resource('cursos.categorias', CategoriaController::class)
        ->shallow()
        ->except('show');

    Route::resource('categorias.atividades', AtividadeController::class)
        ->shallow()
        ->except('show');

    Route::patch('/categorias/{categoria}/toggle-ativo', [CategoriaController::class, 'toggleAtivo'])
        ->name('categorias.toggle-ativo');

    Route::patch('/atividades/{atividade}/toggle-ativo', [AtividadeController::class, 'toggleAtivo'])
        ->name('atividades.toggle-ativo');
});

require __DIR__ . '/auth.php';
