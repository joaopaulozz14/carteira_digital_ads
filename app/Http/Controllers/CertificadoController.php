<?php

namespace App\Http\Controllers;

use App\Models\Certificado;
use App\Models\Categoria;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Http\Requests\StoreCertificadoRequest;
use App\Http\Requests\UpdateCertificadoRequest;
use Illuminate\Support\Facades\Storage;
use App\Models\Atividade;
use App\Http\Requests\AprovarCertificadoRequest;
use App\Http\Requests\RejeitarCertificadoRequest;


class CertificadoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();

        if ($user->tipo === 'ADMIN') {
            $certificados = Certificado::with(['user', 'atividade.categoria'])
                ->whereHas('user', fn($query) => $query->where('instituicao_id', $user->instituicao_id))
                ->get();
        } else {
            $certificados = Certificado::with('atividade.categoria')
                ->where('user_id', $user->id)
                ->get();
        }

        return Inertia::render('Certificados/Index', compact('certificados'));
    }

    /**
     * Show the form for creating a new resource.
     */

    public function create()
    {
        $this->authorize('create', Certificado::class);

        $atividades = Atividade::whereHas('categoria', function ($query) {
            $query->where('curso_id', Auth::user()->curso_id);
        })
            ->where('ativo', true)
            ->with('categoria')
            ->get();

        return Inertia::render('Certificados/Create', [
            'atividades' => $atividades,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCertificadoRequest $request)
    {
        $arquivoPath = $request->file('arquivo_path')->store('certificados', 'public');

        Certificado::create([
            'user_id' => Auth::id(),
            'atividade_id' => $request->atividade_id,
            'titulo' => $request->titulo,
            'data_ingresso' => $request->data_ingresso,
            'data_conclusao' => $request->data_conclusao,
            'periodo' => $request->periodo,
            'horas_declaradas' => 'required|numeric|min:0.01|max:9999',
            'status' => 'PENDENTE',
            'data_envio' => now(),
            'horas_validadas' => null,
            'justificativa' => null,
            'arquivo_path' => $arquivoPath,
        ]);

        return redirect()
            ->route('certificados.index')
            ->with('success', 'Certificado enviado com sucesso! Aguarde a validação.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Certificado $certificado)
    {
        $this->authorize('view', $certificado);

        return Inertia::render('Certificados/Show', [
            'certificado' => $certificado->load('atividade.categoria', 'user'),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Certificado $certificado)
    {
        $this->authorize('view', $certificado);

        /** @var \App\Models\User $user */ // Indica para o Intelephense que a variável $user é do tipo \App\Models\User
        $user = Auth::user();

        if (! $user->can('update', $certificado)) {
            return redirect()
                ->route('certificados.show', $certificado)
                ->with('error', 'Este certificado não pode ser editado.');
        }


        // curso do DONO do certificado, não de quem está editando (importa quando é o admin)
        $atividades = Atividade::whereHas('categoria', function ($query) use ($certificado) {
            $query->where('curso_id', $certificado->user->curso_id);
        })
            ->where(function ($query) use ($certificado) {
                $query->where('ativo', true)->orWhere('id', $certificado->atividade_id);
            })
            ->with('categoria')
            ->get();

        return Inertia::render('Certificados/Edit', [
            'certificado' => $certificado->load('atividade'),
            'atividades' => $atividades,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCertificadoRequest $request, Certificado $certificado)
    {
        $dados = $request->only([
            'atividade_id',
            'titulo',
            'data_ingresso',
            'data_conclusao',
            'periodo',
            'horas_declaradas',
        ]);

        if ($request->hasFile('arquivo_path')) {
            Storage::disk('public')->delete($certificado->arquivo_path);
            $dados['arquivo_path'] = $request->file('arquivo_path')->store('certificados', 'public');
        }

        $certificado->update($dados);

        return redirect()
            ->route('certificados.show', $certificado)
            ->with('success', 'Certificado atualizado com sucesso.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Certificado $certificado)
    {
        $this->authorize('delete', $certificado);

        Storage::disk('public')->delete($certificado->arquivo_path);
        $certificado->delete();

        return redirect()
            ->route('certificados.index')
            ->with('success', 'Certificado excluído com sucesso.');
    }


    public function aprovar(AprovarCertificadoRequest $request, Certificado $certificado)
    {
        $certificado->update([
            'status' => 'APROVADO',
            'horas_validadas' => $request->horas_validadas,
            'justificativa' => null,
        ]);

        return back()->with('success', 'Certificado aprovado.');
    }

    public function rejeitar(RejeitarCertificadoRequest $request, Certificado $certificado)
    {
        $certificado->update([
            'status' => 'REJEITADO',
            'horas_validadas' => null,
            'justificativa' => $request->justificativa,
        ]);

        return back()->with('success', 'Certificado rejeitado.');
    }
}
