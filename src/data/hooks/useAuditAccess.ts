import { useQuery } from '@tanstack/react-query';
import { isAdmin } from '@/core/auth/permissions';
import { getAuditSession } from '@/data/services/auditLogService';
import { useAuthStore } from '@/data/store/authStore';

export function useAuditAccess() {
   const token = useAuthStore((state) => state.token);
   const session = useQuery({
      queryKey: ['audit-session', token],
      queryFn: ({ signal }) => getAuditSession(signal),
      enabled: Boolean(token),
      retry: false,
      staleTime: 0,
      gcTime: 0,
      refetchOnWindowFocus: true,
   });

   return {
      token,
      loading: Boolean(token) && session.isPending,
      failed: session.isError,
      retry: session.refetch,
      allowed:
         Boolean(token) && session.isSuccess && isAdmin(session.data.role),
   };
}
