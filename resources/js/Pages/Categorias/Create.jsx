import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create({ curso }) {
    const { data, setData, post, processing, errors } = useForm({
        nome: '',
        max_pontos_curso: '',
        max_pontos_semestre: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('cursos.categorias.store', curso.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Nova Categoria
                </h2>
            }
        >
            <Head title="Nova Categoria" />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-xl mx-auto px-4">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <p className="text-sm text-text-secondary mb-6">
                            Curso: <span className="text-text-heading font-medium">{curso.nome}</span>
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Nome da categoria</label>
                                <input
                                    type="text"
                                    value={data.nome}
                                    onChange={e => setData('nome', e.target.value)}
                                    placeholder="Ex: Atividades de pesquisa ou extensão e publicações"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.nome && <p className="text-status-red-text text-sm mt-1.5">{errors.nome}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">
                                    Teto de pontos ao longo do curso
                                </label>
                                <p className="text-sm text-text-secondary mb-1.5">Deixe em branco se esta categoria não tiver esse limite.</p>
                                <input
                                    type="number"
                                    value={data.max_pontos_curso}
                                    onChange={e => setData('max_pontos_curso', e.target.value)}
                                    placeholder="Ex: 120"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.max_pontos_curso && <p className="text-status-red-text text-sm mt-1.5">{errors.max_pontos_curso}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">
                                    Teto de pontos por semestre
                                </label>
                                <p className="text-sm text-text-secondary mb-1.5">Deixe em branco se esta categoria não tiver esse limite.</p>
                                <input
                                    type="number"
                                    value={data.max_pontos_semestre}
                                    onChange={e => setData('max_pontos_semestre', e.target.value)}
                                    placeholder="Ex: 80"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.max_pontos_semestre && <p className="text-status-red-text text-sm mt-1.5">{errors.max_pontos_semestre}</p>}
                            </div>

                            <div className="flex items-center gap-4 pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-base font-semibold hover:bg-action-blue-dark disabled:opacity-50 transition-colors"
                                >
                                    {processing ? 'Salvando...' : 'Criar categoria'}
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