import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ curso }) {
    const { data, setData, put, processing, errors } = useForm({
        nome: curso.nome,
        campus: curso.campus ?? '',
        carga_horaria_total_exigida: curso.carga_horaria_total_exigida,
        minimo_tipos_atividade_diferentes: curso.minimo_tipos_atividade_diferentes ?? '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('cursos.update', curso.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Editar Curso
                </h2>
            }
        >
            <Head title="Editar Curso" />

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
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading focus:border-action-blue focus:outline-none"
                                />
                                {errors.nome && <p className="text-status-red-text text-sm mt-1.5">{errors.nome}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Campus</label>
                                <input
                                    type="text"
                                    value={data.campus}
                                    onChange={e => setData('campus', e.target.value)}
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading focus:border-action-blue focus:outline-none"
                                />
                                {errors.campus && <p className="text-status-red-text text-sm mt-1.5">{errors.campus}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Carga horária total exigida (pontos)</label>
                                <input
                                    type="number"
                                    value={data.carga_horaria_total_exigida}
                                    onChange={e => setData('carga_horaria_total_exigida', e.target.value)}
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading focus:border-action-blue focus:outline-none"
                                />
                                {errors.carga_horaria_total_exigida && (
                                    <p className="text-status-red-text text-sm mt-1.5">{errors.carga_horaria_total_exigida}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">
                                    Mínimo de tipos de atividade diferentes
                                </label>
                                <input
                                    type="number"
                                    value={data.minimo_tipos_atividade_diferentes}
                                    onChange={e => setData('minimo_tipos_atividade_diferentes', e.target.value)}
                                    placeholder="Deixe em branco se não houver essa exigência"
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
                                    {processing ? 'Salvando...' : 'Salvar alterações'}
                                </button>
                                <Link href={route('cursos.categorias.index', curso.id)} className="text-base text-text-secondary hover:text-text-heading">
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