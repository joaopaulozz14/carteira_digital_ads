<?php

namespace App\Policies;

use App\Models\Certificado;
use App\Models\User;

class CertificadoPolicy
{
    public function create(User $user): bool
    {
        return $user->tipo === 'ESTUDANTE' && $user->curso_id !== null;
    }

    public function view(User $user, Certificado $certificado): bool
    {
        if ($user->tipo === 'ADMIN') {
            return $user->instituicao_id === $certificado->user->instituicao_id;
        }

        return $user->id === $certificado->user_id;
    }

    public function update(User $user, Certificado $certificado): bool
    {
        return $user->tipo === 'ESTUDANTE'
            && $user->id === $certificado->user_id
            && $certificado->status === 'PENDENTE';
    }

    public function delete(User $user, Certificado $certificado): bool
    {
        return $this->update($user, $certificado);
    }

    public function aprovar(User $user, Certificado $certificado): bool
    {
        return $user->tipo === 'ADMIN'
            && $user->instituicao_id === $certificado->user->instituicao_id
            && $certificado->status === 'PENDENTE';
    }

    public function rejeitar(User $user, Certificado $certificado): bool
    {
        return $this->aprovar($user, $certificado);
    }
}