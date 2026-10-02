import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ cursos }) {
    const handleExcluir = (curso) => {
        if (confirm(`Excluir o curso "${curso.nome}"? Isso só é possível se não houver categorias/certificados vinculados.`)) {
            router.delete(route('cursos.destroy', curso.id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Configurações de Regras
                </h2>
            }
        >
            <Head title="Cursos" />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-5xl mx-auto px-4 md:px-8">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h1 className="font-display font-semibold text-xl text-text-heading">
                                Cursos
                            </h1>
                            <Link
                                href={route('cursos.create')}
                                className="min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-sm font-semibold hover:bg-action-blue-dark transition-colors"
                            >
                                Novo curso
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {cursos.map((curso) => (
                                <div
                                    key={curso.id}
                                    className="rounded-input border border-[#EEF1F5] p-5 hover:border-action-blue transition-colors"
                                >
                                    <Link
                                        href={route('cursos.categorias.index', curso.id)}
                                        className="block mb-3"
                                    >
                                        <p className="font-semibold text-base text-text-heading">{curso.nome}</p>
                                        <p className="text-sm text-text-secondary mt-0.5">{curso.campus}</p>
                                    </Link>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="text-xs bg-bg-input text-text-secondary px-3 py-1 rounded-pill">
                                            {curso.carga_horaria_total_exigida} pontos exigidos
                                        </span>
                                        <span className="text-xs bg-bg-input text-text-secondary px-3 py-1 rounded-pill">
                                            {curso.categorias_count ?? 0} categorias
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-4 text-sm">
                                        <Link
                                            href={route('cursos.categorias.index', curso.id)}
                                            className="text-action-blue hover:text-action-blue-dark hover:underline font-medium"
                                        >
                                            Ver categorias
                                        </Link>
                                        <Link
                                            href={route('cursos.edit', curso.id)}
                                            className="text-text-secondary hover:text-text-heading hover:underline"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => handleExcluir(curso)}
                                            className="text-status-red-text hover:underline"
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {cursos.length === 0 && (
                                <p className="text-text-secondary text-sm col-span-2 py-8 text-center">
                                    Nenhum curso cadastrado ainda.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}