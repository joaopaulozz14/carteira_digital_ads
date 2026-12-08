import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CORES = ['#0057FF', '#8EC37D', '#FCE7B1', '#BF8DD6', '#C0E9F3', '#CF928B'];

const statusStyles = {
    PENDENTE: { icon: 'bg-status-amber-badge text-status-amber-text' },
    APROVADO: { icon: 'bg-status-green-bg text-status-green-text' },
    REJEITADO: { icon: 'bg-status-red text-white' },
};

// 7.5 -> "7,5"
const fmt = (n) => Number(n ?? 0).toLocaleString('pt-BR', { maximumFractionDigits: 2 });

export default function Aluno({ progresso }) {
    // A cor vem do índice da categoria, para a fatia e a legenda lateral coincidirem
    const dadosGrafico = progresso.categorias
        .map((c, i) => ({ name: c.nome, value: c.contabilizado, cor: CORES[i % CORES.length] }))
        .filter((d) => d.value > 0);

    const resumo = [
        { label: 'Pendentes', valor: progresso.contagens.PENDENTE, key: 'PENDENTE' },
        { label: 'Aprovados', valor: progresso.contagens.APROVADO, key: 'APROVADO' },
        { label: 'Rejeitados', valor: progresso.contagens.REJEITADO, key: 'REJEITADO' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            {/* ===================== HERO ===================== */}
            <section className="bg-navy-deep text-white py-12">
                <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                    <div className="lg:max-w-[560px]">
                        <h1 className="font-display font-semibold text-white text-[28px] md:text-4xl leading-tight">
                            Minha Carteira Digital
                        </h1>
                        <p className="mt-4 text-[#C9D3E0] text-base leading-relaxed max-w-[58ch]">
                            Acompanhe seus pontos contabilizados por categoria e o status dos seus certificados.
                        </p>
                        <div className="mt-6">
                            <Link
                                href={route('certificados.index')}
                                className="inline-flex items-center justify-center min-h-touch px-5 py-3 rounded-btn bg-action-blue text-white text-sm font-semibold hover:bg-action-blue-dark transition-colors"
                            >
                                Ver todos os certificados
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:w-[480px] lg:shrink-0 gap-4">
                        {resumo.map((item) => {
                            const style = statusStyles[item.key];
                            return (
                                <div key={item.key} className="bg-navy-secondary rounded-card shadow-card p-5">
                                    <span
                                        className={`inline-flex items-center justify-center w-9 h-9 rounded-icon font-display font-semibold text-sm mb-3 ${style.icon}`}
                                    >
                                        {item.valor}
                                    </span>
                                    <p className="text-sm text-white font-semibold">{item.label}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ===================== GRÁFICO ===================== */}
            <section className="bg-navy-deep/6 py-12">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">

                        {/* Gráfico de rosca */}
                        <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                            <h2 className="font-display font-semibold text-xl text-text-heading mb-1">
                                Pontos contabilizados por categoria
                            </h2>
                            <p className="text-sm text-text-secondary mb-6">
                                Considera apenas certificados aprovados, respeitando os tetos de cada categoria
                            </p>

                            {dadosGrafico.length === 0 ? (
                                <div className="flex flex-col items-center justify-center gap-3 py-16">
                                    <span className="w-14 h-14 rounded-icon bg-bg-input flex items-center justify-center">
                                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                            <path d="M4 6a2 2 0 012-2h9l5 5v9a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" stroke="#7D818D" strokeWidth="1.6" strokeLinejoin="round" />
                                            <path d="M9 13h6M9 17h4" stroke="#7D818D" strokeWidth="1.6" strokeLinecap="round" />
                                        </svg>
                                    </span>
                                    <p className="text-base text-text-secondary">
                                        Nenhum certificado aprovado ainda.
                                    </p>
                                </div>
                            ) : (
                                <div className="h-[320px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={dadosGrafico}
                                                dataKey="value"
                                                nameKey="name"
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={70}
                                                outerRadius={110}
                                                paddingAngle={3}
                                            >
                                                {dadosGrafico.map((item) => (
                                                    <Cell key={item.name} fill={item.cor} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                formatter={(value) => [`${fmt(value)} pontos`, 'Contabilizado']}
                                                contentStyle={{
                                                    borderRadius: '8px',
                                                    border: '1px solid #EEF1F5',
                                                    fontSize: '13px',
                                                }}
                                            />
                                            <Legend
                                                verticalAlign="bottom"
                                                height={36}
                                                iconType="circle"
                                                wrapperStyle={{ fontSize: '13px', color: '#7D818D' }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            )}
                        </div>

                        {/* Resumo lateral */}
                        <div className="bg-white rounded-card shadow-card p-6 md:p-8">
                            <h2 className="font-display font-semibold text-xl text-text-heading mb-6">
                                Resumo geral
                            </h2>

                            <div className="flex items-center gap-4 mb-4">
                                <span className="w-12 h-12 rounded-icon bg-action-blue flex items-center justify-center shrink-0">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="1.8" />
                                        <path d="M12 7v5l3.5 2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                                    </svg>
                                </span>
                                <div>
                                    <p className="text-2xl font-display font-semibold text-text-heading">
                                        {fmt(progresso.total)}
                                    </p>
                                    <p className="text-sm text-text-secondary">Pontos contabilizados</p>
                                </div>
                            </div>

                            {/* Meta do curso */}
                            {progresso.meta && (
                                <div className="mb-6">
                                    <div
                                        className="h-2 rounded-pill bg-bg-input overflow-hidden"
                                        role="progressbar"
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-valuenow={progresso.percentual}
                                        aria-label="Progresso em relação à meta do curso"
                                    >
                                        <div
                                            className="h-full bg-action-blue"
                                            style={{ width: `${progresso.percentual}%` }}
                                        />
                                    </div>
                                    <p className="text-sm text-text-secondary mt-1.5">
                                        {fmt(progresso.total)} de {fmt(progresso.meta)} pontos ({progresso.percentual}%)
                                    </p>
                                </div>
                            )}

                            <div className="space-y-3">
                                {progresso.categorias.length === 0 && (
                                    <p className="text-sm text-text-secondary">
                                        Nenhuma categoria cadastrada para o seu curso.
                                    </p>
                                )}

                                {progresso.categorias.map((c, index) => (
                                    <div
                                        key={c.id}
                                        className="flex items-center justify-between gap-3 text-sm py-2 border-b border-[#EEF1F5] last:border-0"
                                    >
                                        <span className="flex items-center gap-2 text-text-heading font-medium">
                                            <span
                                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                                style={{ backgroundColor: CORES[index % CORES.length] }}
                                            />
                                            {c.nome}
                                        </span>
                                        <span className="text-right shrink-0">
                                            <span className="font-semibold text-text-heading">
                                                {fmt(c.contabilizado)}
                                                {c.teto_curso ? ` / ${fmt(c.teto_curso)}` : ''}
                                            </span>
                                            {c.bruto > c.contabilizado && (
                                                <span className="block text-xs text-text-secondary">
                                                    teto aplicado ({fmt(c.bruto)} enviados)
                                                </span>
                                            )}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </AuthenticatedLayout>
    );
}