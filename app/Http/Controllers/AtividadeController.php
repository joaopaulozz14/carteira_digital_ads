<?php

namespace App\Http\Controllers;

use App\Models\Atividade;
use App\Models\Categoria;
use App\Http\Requests\StoreAtividadeRequest;
use App\Http\Requests\UpdateAtividadeRequest;
use Inertia\Inertia;

class AtividadeController extends Controller
{
    public function index(Categoria $categoria)
    {
        $this->authorize('view', $categoria);

        return Inertia::render('Atividades/Index', [
            'categoria' => $categoria->load('curso'),
            'atividades' => $categoria->atividades,
        ]);
    }

    public function create(Categoria $categoria)
    {
        $this->authorize('view', $categoria);

        return Inertia::render('Atividades/Create', compact('categoria'));
    }

    public function store(StoreAtividadeRequest $request, Categoria $categoria)
    {
        Atividade::create([
            'categoria_id' => $categoria->id,
            'nome' => $request->nome,
            'unidade_medida' => $request->unidade_medida,
            'pontos_por_unidade' => $request->pontos_por_unidade,
            'regra_pontuacao' => $request->regra_pontuacao,
            'max_pontos_semestre' => $request->max_pontos_semestre,
            'ativo' => true,
        ]);

        return redirect()
            ->route('categorias.atividades.index', $categoria)
            ->with('success', 'Atividade criada com sucesso.');
    }

    public function edit(Atividade $atividade)
    {
        $this->authorize('update', $atividade);

        return Inertia::render('Atividades/Edit', [
            'atividade' => $atividade->load('categoria.curso'),
        ]);
    }

    public function update(UpdateAtividadeRequest $request, Atividade $atividade)
    {
        $atividade->update($request->validated());

        return redirect()
            ->route('categorias.atividades.index', $atividade->categoria_id)
            ->with('success', 'Atividade atualizada com sucesso.');
    }

    public function destroy(Atividade $atividade)
    {
        $this->authorize('delete', $atividade);
        $categoriaId = $atividade->categoria_id;

        if (! $this->tentarExcluir(fn () => $atividade->delete())) {
            return redirect()->route('categorias.atividades.index', $categoriaId)
                ->with('error', 'Não é possível excluir: existem certificados vinculados. Considere desativá-la.');
        }

        return redirect()->route('categorias.atividades.index', $categoriaId)->with('success', 'Atividade removida com sucesso.');
    }

    public function toggleAtivo(Atividade $atividade)
    {
        $this->authorize('update', $atividade);

        $atividade->update(['ativo' => ! $atividade->ativo]);

        return back()->with('success', $atividade->ativo ? 'Atividade reativada.' : 'Atividade desativada.');
    }
}