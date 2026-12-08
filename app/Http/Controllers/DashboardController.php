<?php
namespace App\Http\Controllers;

use App\Services\ProgressoService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request, ProgressoService $progresso)
    {
        $user = $request->user();

        if ($user->tipo === 'ADMIN') {
            return Inertia::render('Dashboard/Admin');
        }

        return Inertia::render('Dashboard/Aluno', [
            'progresso' => $progresso->calcular($user),
        ]);
    }
}