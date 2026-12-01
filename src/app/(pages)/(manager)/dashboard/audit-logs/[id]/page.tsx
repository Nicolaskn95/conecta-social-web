'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/data/store/authStore';
import { ApiRequestError } from '@/data/services/baseService';
import {
   auditActions,
   auditActor,
   auditEntities,
   auditRoles,
   formatAuditDate,
   getAuditLog,
} from '@/data/services/auditLogService';

export default function AuditLogDetailPage({
   params,
}: {
   params: { id: string };
}) {
   const token = useAuthStore((state) => state.token);
   const result = useQuery({
      queryKey: ['audit-log', token, params.id],
      queryFn: ({ signal }) => getAuditLog(params.id, signal),
      gcTime: 0,
      staleTime: 0,
      refetchOnWindowFocus: true,
   });
   const errorStatus =
      result.error instanceof ApiRequestError ? result.error.status : undefined;
   const log = result.isSuccess ? result.data : undefined;
   const fields = log
      ? [
           ['Data e hora', formatAuditDate(log.created_at)],
           ['Autor', auditActor(log)],
           [
              'Papel no momento da ação',
              log.actor_role
                 ? (auditRoles[log.actor_role] ?? log.actor_role)
                 : 'Não registrado',
           ],
           ['ID do usuário', log.actor_employee_id ?? 'Não registrado'],
           ['Ação', auditActions[log.action_type] ?? log.action_type],
           [
              'Tipo de registro',
              auditEntities[log.entity_type] ?? log.entity_type,
           ],
           ['ID do registro', log.entity_id],
        ]
      : [];

   return (
      <section className="min-h-full space-y-5 bg-slate-50 p-4 text-slate-900 sm:p-6">
         <Link
            href="/dashboard/audit-logs"
            className="font-medium text-primary hover:underline"
         >
            Voltar aos logs de atividades
         </Link>
         <h1 className="text-2xl font-semibold">Detalhe da atividade</h1>
         <div className="max-w-3xl rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            {result.isPending && <p role="status">Carregando atividade…</p>}
            {result.isError && (
               <div className="space-y-3">
                  <p role="alert">
                     {errorStatus === 403
                        ? 'Seu perfil não tem acesso à auditoria.'
                        : errorStatus === 404 || errorStatus === 400
                          ? 'Atividade não encontrada.'
                          : 'Não foi possível carregar a atividade.'}
                  </p>
                  {![400, 403, 404].includes(errorStatus ?? 0) && (
                     <button
                        type="button"
                        className="btn-secondary sm:w-auto"
                        onClick={() => result.refetch()}
                     >
                        Tentar novamente
                     </button>
                  )}
               </div>
            )}
            {log && (
               <>
                  <h2 className="text-lg font-semibold">{log.message}</h2>
                  <dl className="mt-4 grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2">
                     {fields.map(([label, value]) => (
                        <div key={label}>
                           <dt className="text-sm text-slate-600">{label}</dt>
                           <dd className="mt-1 break-words font-medium">
                              {value}
                           </dd>
                        </div>
                     ))}
                  </dl>
               </>
            )}
         </div>
      </section>
   );
}
