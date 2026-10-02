<?php
// app/Http/Requests/StoreAtividadeRequest.php

namespace App\Http\Requests;

use App\Models\Atividade;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreAtividadeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('view', $this->route('categoria'));
    }

    public function rules(): array
    {
        return [
            'nome' => 'required|string|max:2000',
            'unidade_medida' => 'required|string|max:50',
            'pontos_por_unidade' => 'required|numeric|min:0.01',
            'regra_pontuacao' => 'required|string',
            'max_pontos_semestre' => 'nullable|integer|min:1',
        ];
    }
}
