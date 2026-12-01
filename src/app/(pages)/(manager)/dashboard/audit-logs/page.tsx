'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { CaretRightIcon } from '@phosphor-icons/react';
import { useAuthStore } from '@/data/store/authStore';
import { ApiRequestError } from '@/data/services/baseService';
import {
   auditActions,
   auditActor,
   auditEntities,
   formatAuditDate,
   listAuditLogs,
} from '@/data/services/auditLogService';

const emptyFilters = {
   start: '',
   end: '',
   actorId: '',
   actionType: '',
   entityType: '',
};
const inputClass =
   'mt-1 block w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2';

function buildQuery(filters: typeof emptyFilters, page: number) {
   const query = new URLSearchParams({ page: String(page) });
   if (filters.actorId) query.set('actorId', filters.actorId.trim());
   if (filters.actionType) query.set('actionType', filters.actionType);
   if (filters.entityType) query.set('entityType', filters.entityType);
   if (filters.start)
      query.set('from', new Date(`${filters.start}T00:00:00`).toISOString());
   if (filters.end) {
      const end = new Date(`${filters.end}T00:00:00`);
      end.setDate(end.getDate() + 1);
      query.set('before', end.toISOString());
   }
   return query.toString();
}

export default function AuditLogListPage() {
   const token = useAuthStore((state) => state.token);
   const [draft, setDraft] = useState(emptyFilters);
   const [filters, setFilters] = useState(emptyFilters);
   const [page, setPage] = useState(1);
   const query = buildQuery(filters, page);
   const result = useQuery({
      queryKey: ['audit-logs', token, query],
      queryFn: ({ signal }) => listAuditLogs(query, signal),
      gcTime: 0,
      staleTime: 0,
      refetchOnWindowFocus: true,
   });
   const forbidden =
      result.error instanceof ApiRequestError && result.error.status === 403;

   function updateFilter(key: keyof typeof draft, value: string) {
      setDraft((current) => ({ ...current, [key]: value }));
   }

   function submit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      setPage(1);
      setFilters(draft);
   }

   function clear() {
      setDraft(emptyFilters);
      setFilters(emptyFilters);
      setPage(1);
   }

   function filterByActor(actorId: string) {
      setDraft({ ...filters, actorId });
      setFilters({ ...filters, actorId });
      setPage(1);
   }

   return (
      <section className="min-h-full space-y-5 bg-slate-50 p-4 text-slate-900 sm:p-6">
         <h1 className="text-2xl font-semibold">Logs de atividades</h1>

         <form
            onSubmit={submit}
            className="rounded-xl border border-slate-200 bg-white p-4"
         >
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
               <label className="text-sm font-medium">
                  De
                  <input
                     className={inputClass}
                     type="date"
                     max={draft.end || undefined}
                     value={draft.start}
                     onChange={(e) => updateFilter('start', e.target.value)}
                  />
               </label>
               <label className="text-sm font-medium">
                  Até
                  <input
                     className={inputClass}
                     type="date"
                     min={draft.start || undefined}
                     value={draft.end}
                     onChange={(e) => updateFilter('end', e.target.value)}
                  />
               </label>
               <label className="text-sm font-medium">
                  Usuário (ID)
                  <input
                     className={inputClass}
                     value={draft.actorId}
                     maxLength={36}
                     pattern="[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"
                     title="Informe o ID do usuário exibido no detalhe da atividade"
                     onChange={(e) => updateFilter('actorId', e.target.value)}
                  />
               </label>
               <div>
                  <label className="text-sm font-medium" htmlFor="audit-action">
                     Ação
                  </label>
                  <select
                     id="audit-action"
                     className={inputClass}
                     value={draft.actionType}
                     onChange={(e) =>
                        updateFilter('actionType', e.target.value)
                     }
                  >
                     <option value="">Todas</option>
                     {Object.entries(auditActions).map(([value, label]) => (
                        <option key={value} value={value}>
                           {label}
                        </option>
                     ))}
                  </select>
               </div>
               <div>
                  <label className="text-sm font-medium" htmlFor="audit-entity">
                     Tipo de registro
                  </label>
                  <select
                     id="audit-entity"
                     className={inputClass}
                     value={draft.entityType}
                     onChange={(e) =>
                        updateFilter('entityType', e.target.value)
                     }
                  >
                     <option value="">Todos</option>
                     {Object.entries(auditEntities).map(([value, label]) => (
                        <option key={value} value={value}>
                           {label}
                        </option>
                     ))}
                  </select>
               </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
               <button type="submit" className="btn-primary sm:w-auto">
                  Aplicar filtros
               </button>
               <button
                  type="button"
                  className="btn-secondary sm:w-auto"
                  onClick={clear}
               >
                  Limpar filtros
               </button>
            </div>
         </form>

         <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {result.isPending ? (
               <p className="p-4" role="status">
                  Carregando atividades…
               </p>
            ) : result.isError ? (
               <div className="space-y-3 p-4">
                  <p role="alert">
                     {forbidden
                        ? 'Seu perfil não tem acesso à auditoria.'
                        : 'Não foi possível carregar as atividades.'}
                  </p>
                  {!forbidden && (
                     <button
                        type="button"
                        className="btn-secondary sm:w-auto"
                        onClick={() => result.refetch()}
                     >
                        Tentar novamente
                     </button>
                  )}
               </div>
            ) : result.data.items.length === 0 ? (
               <p className="p-4 text-slate-600">
                  Nenhuma atividade encontrada.
               </p>
            ) : (
               <ul className="divide-y divide-slate-200">
                  {result.data.items.map((log) => (
                     <li
                        key={log.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                     >
                        <div className="min-w-0 flex-1">
                           <p className="font-medium">{log.message}</p>
                           <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                              <span>
                                 {auditEntities[log.entity_type] ??
                                    log.entity_type}
                              </span>
                              <span>
                                 {auditActions[log.action_type] ??
                                    log.action_type}
                              </span>
                              <time dateTime={log.created_at}>
                                 {formatAuditDate(log.created_at)}
                              </time>
                              {log.actor_employee_id && log.actor_name ? (
                                 <button
                                    type="button"
                                    className="font-medium text-primary underline underline-offset-2"
                                    onClick={() =>
                                       filterByActor(log.actor_employee_id!)
                                    }
                                    aria-label={`Filtrar atividades de ${log.actor_name}`}
                                 >
                                    {auditActor(log)}
                                 </button>
                              ) : (
                                 <span>{auditActor(log)}</span>
                              )}
                           </div>
                        </div>
                        <Link
                           href={`/dashboard/audit-logs/${encodeURIComponent(log.id)}`}
                           prefetch={false}
                           className="inline-flex min-h-10 items-center gap-1 rounded-md px-2 text-sm font-medium text-primary hover:bg-slate-100"
                           aria-label={`Ver detalhes de ${log.message} ${formatAuditDate(log.created_at)}`}
                        >
                           Ver detalhes <CaretRightIcon size={16} aria-hidden />
                        </Link>
                     </li>
                  ))}
               </ul>
            )}
            {result.isSuccess && (page > 1 || result.data.hasNextPage) && (
               <nav
                  aria-label="Páginas de atividades"
                  className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 p-4"
               >
                  <button
                     className="btn-secondary w-auto disabled:opacity-50"
                     type="button"
                     disabled={page === 1}
                     onClick={() => setPage(page - 1)}
                  >
                     Anterior
                  </button>
                  <span className="text-sm">Página {page}</span>
                  <button
                     className="btn-secondary w-auto disabled:opacity-50"
                     type="button"
                     disabled={!result.data.hasNextPage}
                     onClick={() => setPage(page + 1)}
                  >
                     Próxima
                  </button>
               </nav>
            )}
         </div>
      </section>
   );
}
