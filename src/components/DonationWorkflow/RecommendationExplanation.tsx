'use client';

import { useId, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ApiRequestError } from '@/data/services/baseService';
import {
   getRecommendationExplanation,
   suggestionDetails,
   type RecommendationMode,
   type Suggestion,
} from '@/data/services/recommendations';

export function RecommendationExplanation({
   donationId,
   item,
   mode,
   onRefresh,
}: {
   donationId: string;
   item: Suggestion;
   mode: RecommendationMode;
   onRefresh: () => void;
}) {
   const [open, setOpen] = useState(false);
   const panelId = useId();
   const query = useQuery({
      queryKey: [
         'recommendation-explanation',
         donationId,
         item.id_need,
         mode,
         item,
      ],
      queryFn: () =>
         getRecommendationExplanation(donationId, item.id_need, mode),
      enabled: open,
      staleTime: 0,
      gcTime: 0,
      retry: false,
   });
   const outdated =
      query.error instanceof ApiRequestError && query.error.status === 404;
   const [reason, ...checks] = suggestionDetails(item);
   const explanation = query.isSuccess
      ? query.data
      : { reason, checks, source: 'rules' as const };

   return (
      <div>
         <button
            type="button"
            className="rounded-md py-1 font-medium text-blue-800 underline underline-offset-4"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
         >
            Por que apareceu?
         </button>
         {open && (
            <div
               id={panelId}
               className="space-y-2 rounded-lg bg-slate-50 p-3 text-sm"
            >
               {query.isFetching ? (
                  <p role="status">Consultando explicação…</p>
               ) : outdated ? (
                  <p role="alert">
                     Esta sugestão mudou.{' '}
                     <button
                        type="button"
                        className="font-medium underline"
                        onClick={() => {
                           setOpen(false);
                           onRefresh();
                        }}
                     >
                        Atualizar sugestões
                     </button>
                  </p>
               ) : (
                  <>
                     <p className="font-semibold">Por que foi sugerido</p>
                     <p>{explanation.reason}</p>
                     {!!explanation.checks.length && (
                        <>
                           <p className="font-semibold">O que conferir</p>
                           <ul className="list-disc space-y-1 pl-5">
                              {explanation.checks.map((check) => (
                                 <li key={check}>{check}</li>
                              ))}
                           </ul>
                        </>
                     )}
                     <p className="text-xs text-slate-600">
                        {explanation.source === 'generated'
                           ? 'Explicação com IA baseada nos dados da sugestão.'
                           : 'Explicação baseada nas regras da sugestão.'}
                     </p>
                  </>
               )}
            </div>
         )}
      </div>
   );
}
