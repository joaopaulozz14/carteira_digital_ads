<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use App\Models\Curso;
use App\Http\Requests\StoreCategoriaRequest;
use App\Http\Requests\UpdateCategoriaRequest;
use Inertia\Inertia;

class CategoriaController extends Controller
{
    public function index(Curso $curso)
    {
        $this->authorize('view', $curso);

        $categorias = $curso->categorias()->withCount('atividades')->get();

        return Inertia::render('Categorias/Index', [
            'curso' => $curso,
            'categorias' => $categorias,
        ]);
    }

    public function create(Curso $curso)
    {
        $this->authorize('view', $curso);

        return Inertia::render('Categorias/Create', compact('curso'));
    }

    public function store(StoreCategoriaRequest $request, Curso $curso)
    {
        Categoria::create([
            'curso_id' => $curso->id,
            'nome' => $request->nome,
            'max_pontos_curso' => $request->max_pontos_curso,
            'max_pontos_semestre' => $request->max_pontos_semestre,
            'ativo' => true,
        ]);

        return redirect()
            ->route('cursos.categorias.index', $curso)
            ->with('success', 'Categoria criada com sucesso.');
    }

    public function edit(Categoria $categoria)
    {
        $this->authorize('update', $categoria);

        return Inertia::render('Categorias/Edit', [
            'categoria' => $categoria->load('curso'),
        ]);
    }

    public function update(UpdateCategoriaRequest $request, Categoria $categoria)
    {
        $categoria->update($request->validated());

        return redirect()
            ->route('cursos.categorias.index', $categoria->curso_id)
            ->with('success', 'Categoria atualizada com sucesso.');
    }

    public function destroy(Categoria $categoria)
    {
        $this->authorize('delete', $categoria);
        $cursoId = $categoria->curso_id;

        if (! $this->tentarExcluir(fn () => $categoria->delete())) {
            return redirect()->route('cursos.categorias.index', $cursoId)
                ->with('error', 'Não é possível excluir: existem atividades ou certificados vinculados. Considere desativá-la.');
        }

        return redirect()->route('cursos.categorias.index', $cursoId)->with('success', 'Categoria removida com sucesso.');
    }

    public function toggleAtivo(Categoria $categoria)
    {
        $this->authorize('update', $categoria);

        $categoria->update(['ativo' => ! $categoria->ativo]);

        return back()->with('success', $categoria->ativo ? 'Categoria reativada.' : 'Categoria desativada.');
    }
}