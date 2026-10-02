<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCategoriaRequest extends FormRequest
{
    public function authorize(): bool
    {
        // 'view' do CursoPolicy já garante ADMIN + mesma instituição
        return $this->user()->can('view', $this->route('curso'));
    }

    public function rules(): array
    {
        return [
            'nome' => 'required|string|max:255',
            'max_pontos_curso' => 'nullable|integer|min:1',
            'max_pontos_semestre' => 'nullable|integer|min:1',
        ];
    }
}