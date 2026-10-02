import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ curso, categorias }) {
    const handleExcluir = (categoria) => {
        if (confirm(`Excluir a categoria "${categoria.nome}"? Isso só é possível se não houver atividades/certificados vinculados.`)) {
            router.delete(route('categorias.destroy', categoria.id));
        }
    };

    const handleToggle = (categoria) => {
        router.patch(route('categorias.toggle-ativo', categoria.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Configurações de Regras
                </h2>
            }
        >
            <Head title={`Categorias de ${curso.nome}`} />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-5xl mx-auto px-4 md:px-8">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <nav className="text-sm text-text-secondary mb-4">
                            <Link href={route('cursos.index')} className="hover:text-action-blue hover:underline">Cursos</Link>
                            <span className="mx-2">/</span>
                            <span className="text-text-heading font-medium">{curso.nome}</span>
                        </nav>

                        <div className="flex items-center justify-between mb-6">
                            <h1 className="font-display font-semibold text-xl text-text-heading">Categorias</h1>
                            <Link
                                href={route('cursos.categorias.create', curso.id)}
                                className="min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-sm font-semibold hover:bg-action-blue-dark transition-colors"
                            >
                                Nova categoria
                            </Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            {categorias.map((categoria) => (
                                <div
                                    key={categoria.id}
                                    className="rounded-input border border-[#EEF1F5] p-4 flex items-center justify-between gap-4 hover:border-action-blue transition-colors"
                                >
                                    <Link
                                        href={route('categorias.atividades.index', categoria.id)}
                                        className="flex-1 min-w-0"
                                    >
                                        <p className="font-medium text-base text-text-heading">{categoria.nome}</p>
                                        <p className="text-sm text-text-secondary mt-0.5">
                                            {categoria.atividades_count ?? 0} atividades
                                            {categoria.max_pontos_curso && ` · teto ${categoria.max_pontos_curso} no curso`}
                                            {categoria.max_pontos_semestre && ` · ${categoria.max_pontos_semestre} por semestre`}
                                        </p>
                                    </Link>

                                    <div className="flex items-center gap-3 shrink-0">
                                        <span
                                            className={`text-xs px-3 py-1 rounded-pill font-medium ${
                                                categoria.ativo
                                                    ? 'bg-status-green-bg text-status-green-text'
                                                    : 'bg-bg-input text-text-secondary'
                                            }`}
                                        >
                                            {categoria.ativo ? 'Ativa' : 'Inativa'}
                                        </span>
                                        <button
                                            onClick={() => handleToggle(categoria)}
                                            className="text-sm text-text-secondary hover:text-text-heading hover:underline"
                                        >
                                            {categoria.ativo ? 'Desativar' : 'Reativar'}
                                        </button>
                                        <Link
                                            href={route('categorias.edit', categoria.id)}
                                            className="text-sm text-action-blue hover:text-action-blue-dark hover:underline"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => handleExcluir(categoria)}
                                            className="text-sm text-status-red-text hover:underline"
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {categorias.length === 0 && (
                                <p className="text-text-secondary text-sm py-8 text-center">
                                    Nenhuma categoria cadastrada para este curso ainda.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}