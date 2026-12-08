<?php
// app/Services/ProgressoService.php

namespace App\Services;

use App\Models\Categoria;
use App\Models\Certificado;
use App\Models\User;
use Illuminate\Support\Collection;

class ProgressoService
{
    public function calcular(User $user): array
    {
        $certificados = Certificado::with('atividade.categoria')
            ->where('user_id', $user->id)
            ->get();

        $aprovados = $certificados->where('status', 'APROVADO');

        $categorias = Categoria::where('curso_id', $user->curso_id)
            ->orderBy('id')
            ->get()
            ->map(function ($categoria) use ($aprovados) { // Categoria can be omitted because of type hinting
                $doGrupo = $aprovados->filter(
                    fn ($c) => $c->atividade->categoria_id === $categoria->id
                );

                return $this->porCategoria($categoria, $doGrupo);
            })
            ->values();

        $total = round($categorias->sum('contabilizado'), 2);
        $meta = $user->curso?->carga_horaria_total_exigida;

        return [
            'categorias' => $categorias,
            'total' => $total,
            'meta' => $meta,
            'percentual' => $meta ? min(100, (int) round($total / $meta * 100)) : null,
            'contagens' => [
                'PENDENTE' => $certificados->where('status', 'PENDENTE')->count(),
                'APROVADO' => $aprovados->count(),
                'REJEITADO' => $certificados->where('status', 'REJEITADO')->count(),
            ],
        ];
    }

    private function porCategoria(Categoria $categoria, Collection $certificados): array
    {
        $bruto = $certificados->sum(fn ($c) => (float) $c->horas_validadas);

        // 1) teto semestral da atividade, dentro de cada período
        $porPeriodoAtividade = $certificados
            ->groupBy(fn ($c) => $c->periodo.'|'.$c->atividade_id)
            ->map(function (Collection $itens) {
                $soma = $itens->sum(fn ($c) => (float) $c->horas_validadas);
                $teto = $itens->first()->atividade->max_pontos_semestre;

                return [
                    'periodo' => $itens->first()->periodo,
                    'valor' => $teto !== null ? min($soma, $teto) : $soma,
                ];
            });

        // 2) teto semestral da categoria, dentro de cada período
        $contabilizado = $porPeriodoAtividade
            ->groupBy('periodo')
            ->map(function (Collection $itens) use ($categoria) {
                $soma = $itens->sum('valor');

                return $categoria->max_pontos_semestre !== null
                    ? min($soma, $categoria->max_pontos_semestre)
                    : $soma;
            })
            ->sum();

        // 3) teto da categoria ao longo do curso
        if ($categoria->max_pontos_curso !== null) {
            $contabilizado = min($contabilizado, $categoria->max_pontos_curso);
        }

        return [
            'id' => $categoria->id,
            'nome' => $categoria->nome,
            'bruto' => round($bruto, 2),
            'contabilizado' => round($contabilizado, 2),
            'teto_curso' => $categoria->max_pontos_curso,
        ];
    }
}