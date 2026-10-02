import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nome: '',
        campus: '',
        carga_horaria_total_exigida: '',
        minimo_tipos_atividade_diferentes: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('cursos.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Novo Curso
                </h2>
            }
        >
            <Head title="Novo Curso" />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-xl mx-auto px-4">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Nome do curso</label>
                                <input
                                    type="text"
                                    value={data.nome}
                                    onChange={e => setData('nome', e.target.value)}
                                    placeholder="Ex: Análise e Desenvolvimento de Sistemas"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.nome && <p className="text-status-red-text text-sm mt-1.5">{errors.nome}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Campus</label>
                                <input
                                    type="text"
                                    value={data.campus}
                                    onChange={e => setData('campus', e.target.value)}
                                    placeholder="Ex: Corumbá"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.campus && <p className="text-status-red-text text-sm mt-1.5">{errors.campus}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Carga horária total exigida (pontos)</label>
                                <input
                                    type="number"
                                    value={data.carga_horaria_total_exigida}
                                    onChange={e => setData('carga_horaria_total_exigida', e.target.value)}
                                    placeholder="Ex: 120"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.carga_horaria_total_exigida && (
                                    <p className="text-status-red-text text-sm mt-1.5">{errors.carga_horaria_total_exigida}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">
                                    Mínimo de tipos de atividade diferentes
                                </label>
                                <p className="text-sm text-text-secondary mb-1.5">
                                    Deixe em branco se o curso não exige diversidade de atividades (regra específica, ex.: UFMS).
                                </p>
                                <input
                                    type="number"
                                    value={data.minimo_tipos_atividade_diferentes}
                                    onChange={e => setData('minimo_tipos_atividade_diferentes', e.target.value)}
                                    placeholder="Ex: 2"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.minimo_tipos_atividade_diferentes && (
                                    <p className="text-status-red-text text-sm mt-1.5">{errors.minimo_tipos_atividade_diferentes}</p>
                                )}
                            </div>

                            <div className="flex items-center gap-4 pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-base font-semibold hover:bg-action-blue-dark disabled:opacity-50 transition-colors"
                                >
                                    {processing ? 'Salvando...' : 'Criar curso'}
                                </button>
                                <Link href={route('cursos.index')} className="text-base text-text-secondary hover:text-text-heading">
                                    Cancelar
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}