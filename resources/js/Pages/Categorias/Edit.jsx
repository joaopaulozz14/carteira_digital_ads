import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ categoria }) {
    const { data, setData, put, processing, errors } = useForm({
        nome: categoria.nome,
        max_pontos_curso: categoria.max_pontos_curso ?? '',
        max_pontos_semestre: categoria.max_pontos_semestre ?? '',
        ativo: categoria.ativo,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('categorias.update', categoria.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Editar Categoria
                </h2>
            }
        >
            <Head title="Editar Categoria" />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-xl mx-auto px-4">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <p className="text-sm text-text-secondary mb-6">
                            Curso: <span className="text-text-heading font-medium">{categoria.curso.nome}</span>
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Nome da categoria</label>
                                <input
                                    type="text"
                                    value={data.nome}
                                    onChange={e => setData('nome', e.target.value)}
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading focus:border-action-blue focus:outline-none"
                                />
                                {errors.nome && <p className="text-status-red-text text-sm mt-1.5">{errors.nome}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Teto de pontos ao longo do curso</label>
                                <input
                                    type="number"
                                    value={data.max_pontos_curso}
                                    onChange={e => setData('max_pontos_curso', e.target.value)}
                                    placeholder="Deixe em branco se não houver esse limite"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.max_pontos_curso && <p className="text-status-red-text text-sm mt-1.5">{errors.max_pontos_curso}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Teto de pontos por semestre</label>
                                <input
                                    type="number"
                                    value={data.max_pontos_semestre}
                                    onChange={e => setData('max_pontos_semestre', e.target.value)}
                                    placeholder="Deixe em branco se não houver esse limite"
                                    className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                />
                                {errors.max_pontos_semestre && <p className="text-status-red-text text-sm mt-1.5">{errors.max_pontos_semestre}</p>}
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.ativo}
                                    onChange={e => setData('ativo', e.target.checked)}
                                    className="w-5 h-5 rounded border-[#CBD5E1] text-action-blue focus:ring-action-blue"
                                />
                                <span className="text-base text-text-heading">Categoria ativa (visível para novos certificados)</span>
                            </label>

                            <div className="flex items-center gap-4 pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-base font-semibold hover:bg-action-blue-dark disabled:opacity-50 transition-colors"
                                >
                                    {processing ? 'Salvando...' : 'Salvar alterações'}
                                </button>
                                <Link href={route('cursos.categorias.index', categoria.curso_id)} className="text-base text-text-secondary hover:text-text-heading">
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