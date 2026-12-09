import React, { useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Search, Check, X, ArrowUpRight } from 'lucide-react';

const AVATAR_CORES = ['#0057FF', '#3FA772', '#7C9CF0', '#BF8DD6', '#CF928B', '#6B7A99'];

// 7.5 -> "7,5"
const fmt = (n) => Number(n ?? 0).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const fmtData = (iso) => (iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('pt-BR') : '-');

const STATUS = {
  PENDENTE: { label: 'Pendente', className: 'bg-status-amber-badge text-status-amber-text' },
  APROVADO: { label: 'Aprovado', className: 'bg-status-green-bg text-status-green-text' },
  REJEITADO: { label: 'Rejeitado', className: 'bg-status-red text-white' },
};

function StatusChip({ status }) {
  const s = STATUS[status];
  return (
    <span className={`${s.className} rounded-pill px-2.5 py-1 text-xs font-bold`}>
      {s.label}
    </span>
  );
}

/* Formulários de decisão. O `key` no uso reinicia o estado ao trocar de certificado. */
function Analise({ certificado }) {
  const aprovar = useForm({ horas_validadas: certificado.horas_declaradas });
  const rejeitar = useForm({ justificativa: '' });

  return (
    <div className="flex flex-col gap-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          aprovar.patch(route('certificados.aprovar', certificado.id), { preserveScroll: true });
        }}
      >
        <label className="mb-1.5 block text-[11.5px] text-text-secondary">Pontuação conferida</label>
        <input
          type="number"
          step="0.5"
          min="0.5"
          value={aprovar.data.horas_validadas}
          onChange={(e) => aprovar.setData('horas_validadas', e.target.value)}
          className="min-h-touch w-full rounded-input border-0 bg-bg-input px-3.5 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-action-blue"
        />
        {aprovar.errors.horas_validadas && (
          <p className="mt-1.5 text-sm text-status-red-text">{aprovar.errors.horas_validadas}</p>
        )}
        <button
          type="submit"
          disabled={aprovar.processing}
          className="mt-2 flex min-h-touch w-full items-center justify-center gap-2 rounded-btn bg-action-blue text-[13.5px] font-bold text-white transition-colors hover:bg-action-blue-dark disabled:opacity-50"
        >
          <Check size={15} /> Aprovar
        </button>
      </form>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          rejeitar.patch(route('certificados.rejeitar', certificado.id), { preserveScroll: true });
        }}
      >
        <label className="mb-1.5 block text-[11.5px] text-text-secondary">Motivo da rejeição</label>
        <textarea
          rows={3}
          value={rejeitar.data.justificativa}
          onChange={(e) => rejeitar.setData('justificativa', e.target.value)}
          className="w-full rounded-input border-0 bg-bg-input p-3.5 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-action-blue"
        />
        {rejeitar.errors.justificativa && (
          <p className="mt-1.5 text-sm text-status-red-text">{rejeitar.errors.justificativa}</p>
        )}
        <button
          type="submit"
          disabled={rejeitar.processing}
          className="mt-2 flex min-h-touch w-full items-center justify-center gap-2 rounded-btn bg-status-red text-[13.5px] font-bold text-white disabled:opacity-50"
        >
          <X size={15} /> Rejeitar
        </button>
      </form>
    </div>
  );
}

export default function Admin({ certificados, counts }) {
  const [tab, setTab] = useState('PENDENTE');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(
    certificados.find((c) => c.status === 'PENDENTE')?.id ?? null
  );

  const total = {
    PENDENTE: counts.PENDENTE ?? 0,
    APROVADO: counts.APROVADO ?? 0,
    REJEITADO: counts.REJEITADO ?? 0,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certificados
      .filter((c) => (tab === 'all' ? true : c.status === tab))
      .filter(
        (c) =>
          q === '' ||
          c.aluno.toLowerCase().includes(q) ||
          c.titulo.toLowerCase().includes(q) ||
          c.atividade.toLowerCase().includes(q)
      );
  }, [certificados, tab, query]);

  const selected = certificados.find((c) => c.id === selectedId) || null;

  const tabs = [
    { key: 'PENDENTE', label: 'Pendentes', count: total.PENDENTE },
    { key: 'APROVADO', label: 'Aprovados', count: total.APROVADO },
    { key: 'REJEITADO', label: 'Rejeitados', count: total.REJEITADO },
    { key: 'all', label: 'Todos', count: total.PENDENTE + total.APROVADO + total.REJEITADO },
  ];

  return (
    <AuthenticatedLayout>
      <Head title="Fila de validação" />

      <div className="min-h-screen bg-bg-input font-body text-text-heading">
        <div className="bg-navy-deep px-8 text-white">
          <div className="flex flex-wrap items-center justify-between gap-6 py-8">
            <div>
              <h1 className="mb-2 font-display text-[30px] font-extrabold">Fila de validação</h1>
              <p className="max-w-[420px] text-[14.5px] text-white/65">
                Revise os certificados enviados pelos estudantes antes que entrem na carteira digital deles.
              </p>
            </div>
            <div className="flex gap-3.5">
              <div className="min-w-[110px] rounded-card bg-white/[0.06] px-[22px] py-3.5">
                <div className="text-[22px] font-display font-extrabold text-[#F2C871]">{total.PENDENTE}</div>
                <div className="text-[12.5px] text-white/60">Pendentes</div>
              </div>
              <div className="min-w-[110px] rounded-card bg-white/[0.06] px-[22px] py-3.5">
                <div className="text-[22px] font-display font-extrabold text-[#7EDBA4]">{total.APROVADO}</div>
                <div className="text-[12.5px] text-white/60">Aprovados</div>
              </div>
              <div className="min-w-[110px] rounded-card bg-white/[0.06] px-[22px] py-3.5">
                <div className="text-[22px] font-display font-extrabold text-[#F0918A]">{total.REJEITADO}</div>
                <div className="text-[12.5px] text-white/60">Rejeitados</div>
              </div>
            </div>
          </div>
        </div>

        {/* Corpo */}
        <div className={`grid gap-5 px-8 pb-12 pt-7 grid-cols-1 ${selected ? 'lg:grid-cols-[1.7fr_1fr]' : ''}`}>
          {/* Lista */}
          <div className="rounded-card bg-white shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-[22px] py-[18px]">
              <div className="flex flex-wrap gap-1.5">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`flex items-center gap-1.5 rounded-btn px-3.5 py-1.5 text-[13px] font-semibold ${
                      tab === t.key ? 'bg-action-blue/10 text-action-blue' : 'text-text-secondary'
                    }`}
                  >
                    {t.label}
                    <span
                      className={`rounded-pill px-1.5 py-0.5 text-[11px] ${
                        tab === t.key ? 'bg-action-blue text-white' : 'bg-gray-200 text-text-secondary'
                      }`}
                    >
                      {t.count}
                    </span>
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-2.5 text-text-secondary" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar estudante ou atividade"
                  className="w-[220px] rounded-input border-0 bg-bg-input py-1.5 pl-8 pr-3 text-[13px] focus:outline-none focus:ring-2 focus:ring-action-blue"
                />
              </div>
            </div>

            <div>
              {filtered.length === 0 && (
                <div className="px-[22px] py-10 text-center text-[13.5px] text-text-secondary">
                  {certificados.length === 0
                    ? 'Nenhum certificado enviado ainda.'
                    : 'Nada por aqui. Ajuste a busca ou volte mais tarde.'}
                </div>
              )}
              {filtered.map((c, idx) => {
                const isSel = c.id === selectedId;
                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    className={`flex cursor-pointer items-center gap-3.5 border-l-[3px] px-[22px] py-3.5 ${
                      isSel ? 'border-action-blue bg-action-blue/5' : 'border-transparent'
                    } ${idx === filtered.length - 1 ? '' : 'border-b border-b-gray-200'}`}
                  >
                    <div
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-pill text-[12.5px] font-bold text-white"
                      style={{ backgroundColor: AVATAR_CORES[c.categoria_id % AVATAR_CORES.length] }}
                    >
                      {c.aluno.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13.5px] font-bold">{c.aluno}</div>
                      <div className="truncate text-xs text-text-secondary">
                        {c.titulo} · {c.categoria}
                      </div>
                    </div>
                    <div className="w-16 text-right text-[13px] font-bold">
                      {fmt(c.status === 'APROVADO' ? c.horas_validadas : c.horas_declaradas)} pts
                    </div>
                    <div className="w-24 text-xs text-text-table-head">{fmtData(c.data_envio)}</div>
                    <div className="w-[100px] text-right">
                      <StatusChip status={c.status} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Painel de detalhe */}
          {selected && (
            <div className="h-fit rounded-card bg-white p-6 shadow-card">
              <div className="mb-1 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="mb-1 truncate text-xs text-text-secondary">
                    #{selected.id} · {selected.email}
                  </div>
                  <div className="text-[19px] font-display font-extrabold">{selected.aluno}</div>
                </div>
                <StatusChip status={selected.status} />
              </div>

              <div className="my-5 grid grid-cols-2 gap-4">
                {[
                  ['Certificado', selected.titulo],
                  ['Atividade', selected.atividade],
                  ['Categoria', selected.categoria],
                  ['Período', selected.periodo],
                  ['Pontos declarados', fmt(selected.horas_declaradas)],
                  ['Enviado em', fmtData(selected.data_envio)],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-0.5 text-[11.5px] text-text-secondary">{label}</div>
                    <div className="text-[13.5px] font-semibold">{value}</div>
                  </div>
                ))}
              </div>

              <div className="mb-1.5 text-[11.5px] text-text-secondary">Regra de pontuação da atividade</div>
              <div className="mb-5 rounded-input border border-gray-200 bg-bg-input p-3.5 text-[13.5px] leading-relaxed text-text-heading">
                {selected.regra_pontuacao}
              </div>

              {selected.status === 'PENDENTE' && <Analise key={selected.id} certificado={selected} />}

              {selected.status === 'APROVADO' && (
                <div className="flex items-center gap-2 text-[13px] font-semibold text-status-green-text">
                  <Check size={15} /> Aprovado com {fmt(selected.horas_validadas)} pontos conferidos.
                </div>
              )}

              {selected.status === 'REJEITADO' && (
                <div className="rounded-input border border-status-red bg-status-red/10 p-3.5 text-[13.5px] text-status-red-text">
                  <div className="mb-1 flex items-center gap-2 font-semibold">
                    <X size={15} /> Rejeitado
                  </div>
                  {selected.justificativa}
                </div>
              )}

              <Link
                href={route('certificados.show', selected.id)}
                className="mt-4 flex items-center gap-1 text-[12.5px] font-semibold text-action-blue hover:text-action-blue-dark"
              >
                Abrir certificado e PDF <ArrowUpRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}