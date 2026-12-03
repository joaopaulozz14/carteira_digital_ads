<?php
// app/Http/Controllers/OnboardingController.php

namespace App\Http\Controllers;

use App\Models\Curso;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class OnboardingController extends Controller
{
    public function create(Request $request)
    {
        $user = $request->user();

        abort_unless($user->tipo === 'ESTUDANTE', 403);

        if ($user->curso_id) {
            return redirect()->route('dashboard');
        }

        return Inertia::render('Onboarding/Curso', [
            'cursos' => Curso::where('instituicao_id', $user->instituicao_id)
                ->orderBy('nome')
                ->get(['id', 'nome', 'campus']),
        ]);
    }

    public function store(Request $request)
    {
        $user = $request->user();

        abort_unless($user->tipo === 'ESTUDANTE', 403);
        abort_if($user->curso_id, 403); // depois de definido, só a coordenação altera

        $dados = $request->validate([
            'curso_id' => [
                'required',
                Rule::exists('cursos', 'id')->where('instituicao_id', $user->instituicao_id),
            ],
        ]);

        $user->forceFill(['curso_id' => $dados['curso_id']])->save();

        return redirect()->route('dashboard')->with('success', 'Curso definido. Bem-vindo(a)!');
    }
}