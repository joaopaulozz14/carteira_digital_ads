import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ categoria, atividades }) {
    const handleExcluir = (atividade) => {
        if (confirm(`Excluir a atividade "${atividade.nome}"? Isso só é possível se não houver certificados vinculados.`)) {
            router.delete(route('atividades.destroy', atividade.id));
        }
    };

    const handleToggle = (atividade) => {
        router.patch(route('atividades.toggle-ativo', atividade.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Configurações de Regras
                </h2>
            }
        >
            <Head title={`Atividades de ${categoria.nome}`} />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-5xl mx-auto px-4 md:px-8">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <nav className="text-sm text-text-secondary mb-4">
                            <Link href={route('cursos.index')} className="hover:text-action-blue hover:underline">Cursos</Link>
                            <span className="mx-2">/</span>
                            <Link href={route('cursos.categorias.index', categoria.curso.id)} className="hover:text-action-blue hover:underline">
                                {categoria.curso.nome}
                            </Link>
                            <span className="mx-2">/</span>
                            <span className="text-text-heading font-medium">{categoria.nome}</span>
                        </nav>

                        <div className="flex items-center justify-between mb-6">
                            <h1 className="font-display font-semibold text-xl text-text-heading">Atividades</h1>
                            <Link
                                href={route('categorias.atividades.create', categoria.id)}
                                className="min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-sm font-semibold hover:bg-action-blue-dark transition-colors"
                            >
                                Nova atividade
                            </Link>
                        </div>

                        <div className="flex flex-col gap-3">
                            {atividades.map((atividade) => (
                                <div
                                    key={atividade.id}
                                    className="rounded-input border border-[#EEF1F5] p-4"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-base text-text-heading">{atividade.nome}</p>
                                            <p className="text-sm text-text-secondary mt-1">
                                                {atividade.pontos_por_unidade} pontos por {atividade.unidade_medida}
                                                {atividade.max_pontos_semestre && ` · teto ${atividade.max_pontos_semestre} por semestre`}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            <span
                                                className={`text-xs px-3 py-1 rounded-pill font-medium ${
                                                    atividade.ativo
                                                        ? 'bg-status-green-bg text-status-green-text'
                                                        : 'bg-bg-input text-text-secondary'
                                                }`}
                                            >
                                                {atividade.ativo ? 'Ativa' : 'Inativa'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-3 pt-3 border-t border-[#EEF1F5] flex items-center gap-4">
                                        <button
                                            onClick={() => handleToggle(atividade)}
                                            className="text-sm text-text-secondary hover:text-text-heading hover:underline"
                                        >
                                            {atividade.ativo ? 'Desativar' : 'Reativar'}
                                        </button>
                                        <Link
                                            href={route('atividades.edit', atividade.id)}
                                            className="text-sm text-action-blue hover:text-action-blue-dark hover:underline"
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => handleExcluir(atividade)}
                                            className="text-sm text-status-red-text hover:underline"
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {atividades.length === 0 && (
                                <p className="text-text-secondary text-sm py-8 text-center">
                                    Nenhuma atividade cadastrada para esta categoria ainda.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}