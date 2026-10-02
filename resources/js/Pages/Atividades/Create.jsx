import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create({ categoria }) {
    const { data, setData, post, processing, errors } = useForm({
        nome: '',
        unidade_medida: '',
        pontos_por_unidade: '',
        regra_pontuacao: '',
        max_pontos_semestre: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('categorias.atividades.store', categoria.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="font-display font-semibold text-2xl text-text-heading">
                    Nova Atividade
                </h2>
            }
        >
            <Head title="Nova Atividade" />

            <div className="bg-bg-banner min-h-[calc(100vh-64px)] py-10">
                <div className="max-w-2xl mx-auto px-4">
                    <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                        <p className="text-sm text-text-secondary mb-6">
                            Categoria: <span className="text-text-heading font-medium">{categoria.nome}</span>
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Nome da atividade</label>
                                <textarea
                                    value={data.nome}
                                    onChange={e => setData('nome', e.target.value)}
                                    rows={2}
                                    placeholder="Ex: Participação como agente em atividades culturais..."
                                    className="w-full px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none resize-y"
                                />
                                {errors.nome && <p className="text-status-red-text text-sm mt-1.5">{errors.nome}</p>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-base font-medium text-text-heading mb-2">Unidade de medida</label>
                                    <input
                                        type="text"
                                        value={data.unidade_medida}
                                        onChange={e => setData('unidade_medida', e.target.value)}
                                        placeholder="Ex: hora, participação, mês"
                                        className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                    />
                                    {errors.unidade_medida && <p className="text-status-red-text text-sm mt-1.5">{errors.unidade_medida}</p>}
                                </div>

                                <div>
                                    <label className="block text-base font-medium text-text-heading mb-2">Pontos por unidade</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={data.pontos_por_unidade}
                                        onChange={e => setData('pontos_por_unidade', e.target.value)}
                                        placeholder="Ex: 5 ou 7.5"
                                        className="w-full min-h-touch px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading placeholder:text-text-secondary focus:border-action-blue focus:outline-none"
                                    />
                                    {errors.pontos_por_unidade && <p className="text-status-red-text text-sm mt-1.5">{errors.pontos_por_unidade}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Regra de pontuação (texto completo)</label>
                                <p className="text-sm text-text-secondary mb-1.5">
                                    Use este campo para descrever exceções e condicionais (ex.: "10 pontos por participação ou 15 pontos, caso o trabalho seja da área específica do curso").
                                </p>
                                <textarea
                                    value={data.regra_pontuacao}
                                    onChange={e => setData('regra_pontuacao', e.target.value)}
                                    rows={4}
                                    className="w-full px-4 py-3 bg-bg-input border border-transparent rounded-input text-base text-text-heading focus:border-action-blue focus:outline-none resize-y"
                                />
                                {errors.regra_pontuacao && <p className="text-status-red-text text-sm mt-1.5">{errors.regra_pontuacao}</p>}
                            </div>

                            <div>
                                <label className="block text-base font-medium text-text-heading mb-2">Teto de pontos por semestre</label>
                                <p className="text-sm text-text-secondary mb-1.5">Deixe em branco se esta atividade não tiver esse limite.</p>
                                <input
                                    type="number"
                                    value={data.max_pontos_semestre}
                                    onChange={e => setData('max_pontos_semestre', e.target.value)}
                                    placeholder="Ex: 30"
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
                                    {processing ? 'Salvando...' : 'Criar atividade'}
                                </button>
                                <Link href={route('categorias.atividades.index', categoria.id)} className="text-base text-text-secondary hover:text-text-heading">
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