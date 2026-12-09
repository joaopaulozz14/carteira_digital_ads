<?php

namespace App\Http\Controllers;

use App\Models\Certificado;
use App\Services\ProgressoService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request, ProgressoService $progresso)
    {
        $user = $request->user();

        if ($user->tipo === 'ADMIN') {
            $base = Certificado::whereHas(
                'user',
                fn ($q) => $q->where('instituicao_id', $user->instituicao_id)
            );

            $certificados = (clone $base)
                ->with(['user:id,name,email', 'atividade.categoria'])
                ->orderByDesc('data_envio')
                ->get()
                ->map(fn (Certificado $c) => [
                    'id' => $c->id,
                    'titulo' => $c->titulo,
                    'aluno' => $c->user->name,
                    'email' => $c->user->email,
                    'atividade' => $c->atividade->nome,
                    'regra_pontuacao' => $c->atividade->regra_pontuacao,
                    'categoria_id' => $c->atividade->categoria_id,
                    'categoria' => $c->atividade->categoria->nome,
                    'periodo' => $c->periodo,
                    'horas_declaradas' => $c->horas_declaradas,
                    'horas_validadas' => $c->horas_validadas,
                    'status' => $c->status,
                    'justificativa' => $c->justificativa,
                    'data_envio' => $c->data_envio?->toDateString(),
                ]);

            $counts = (clone $base)
                ->selectRaw('status, count(*) as total')
                ->groupBy('status')
                ->pluck('total', 'status');

            return Inertia::render('Dashboard/Admin', [
                'certificados' => $certificados,
                'counts' => $counts,
            ]);
        }

        return Inertia::render('Dashboard/Aluno', [
            'progresso' => $progresso->calcular($user),
        ]);
    }
}