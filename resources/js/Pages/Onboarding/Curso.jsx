// resources/js/Pages/Onboarding/Curso.jsx
import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Curso({ cursos }) {
    const { data, setData, post, processing, errors } = useForm({ curso_id: '' });

    const submit = (e) => {
        e.preventDefault();
        post(route('onboarding.curso.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Bem-vindo(a)
                </h2>
            }
        >
            <Head title="Escolha seu curso" />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-xl mx-auto px-4">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <h1 className="font-display font-semibold text-xl text-text-heading mb-2">
                            Em qual curso você está matriculado(a)?
                        </h1>
                        <p className="text-sm text-text-secondary mb-6">
                            É a partir do seu curso que o sistema mostra as atividades e as regras de pontuação que
                            valem para você. Depois de confirmar, só a coordenação consegue alterar.
                        </p>

                        {cursos.length === 0 ? (
                            <p className="text-base text-text-secondary">
                                Nenhum curso foi cadastrado para a sua instituição ainda. Procure a coordenação.
                            </p>
                        ) : (
                            <form onSubmit={submit} className="space-y-6">
                                <div>
                                    <select
                                        value={data.curso_id}
                                        onChange={(e) => setData('curso_id', e.target.value)}
                                        className="ds-select w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading focus:border-action-blue focus:outline-none"
                                    >
                                        <option value="">Selecione seu curso</option>
                                        {cursos.map((curso) => (
                                            <option key={curso.id} value={curso.id}>
                                                {curso.nome}{curso.campus ? ` - ${curso.campus}` : ''}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.curso_id && (
                                        <p className="text-status-red-text text-sm mt-1.5">{errors.curso_id}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing || !data.curso_id}
                                    className="w-full min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-base font-semibold hover:bg-action-blue-dark disabled:opacity-50 transition-colors"
                                >
                                    {processing ? 'Salvando...' : 'Confirmar curso'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}