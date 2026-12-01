'use client';

import Link from 'next/link';
import { useAuditAccess } from '@/data/hooks/useAuditAccess';

export default function AuditLayout({
   children,
}: {
   children: React.ReactNode;
}) {
   const { allowed, loading, failed, retry } = useAuditAccess();

   if (allowed) return children;

   return (
      <section className="space-y-4 p-6">
         <h1 className="text-2xl font-semibold">Logs de atividades</h1>
         {loading ? (
            <p role="status">Verificando acesso…</p>
         ) : failed ? (
            <>
               <p role="alert">Não foi possível verificar seu acesso.</p>
               <button
                  type="button"
                  className="btn-secondary sm:w-auto"
                  onClick={() => retry()}
               >
                  Tentar novamente
               </button>
            </>
         ) : (
            <p role="alert">
               Somente administradores podem consultar os logs de atividades.
            </p>
         )}
         <Link
            className="block font-medium text-primary hover:underline"
            href="/dashboard"
         >
            Voltar ao painel
         </Link>
      </section>
   );
}
