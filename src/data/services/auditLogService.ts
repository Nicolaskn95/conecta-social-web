import { requestJson } from './baseService';

export interface AuditLog {
   id: string;
   entity_type: string;
   entity_id: string;
   action_type: string;
   actor_employee_id: string | null;
   actor_name: string | null;
   actor_role: string | null;
   message: string;
   created_at: string;
}

export interface AuditLogPage {
   items: AuditLog[];
   page: number;
   hasNextPage: boolean;
}

async function get<T>(path: string, signal?: AbortSignal) {
   const response = await requestJson<{ data: T }>(
      process.env.NEXT_PUBLIC_API_URL,
      path,
      {
         cache: 'no-store',
         signal,
      }
   );
   return response.data;
}

export function getAuditSession(signal?: AbortSignal) {
   return get<{ id: string; role: string }>('/auth/me', signal);
}

export function listAuditLogs(query: string, signal?: AbortSignal) {
   return get<AuditLogPage>(`/audit-logs?${query}`, signal);
}

export function getAuditLog(id: string, signal?: AbortSignal) {
   return get<AuditLog>(`/audit-logs/${encodeURIComponent(id)}`, signal);
}

export const auditEntities: Record<string, string> = {
   FAMILY: 'Família',
   BENEFICIARY: 'Beneficiário',
   NEED: 'Necessidade',
   DONATION: 'Doação',
   DONATION_TO_FAMILY: 'Destinação',
   EVENT: 'Evento',
};

export const auditActions: Record<string, string> = {
   CREATE: 'Cadastro',
   UPDATE: 'Alteração',
   SOFT_DELETE: 'Desativação',
   STOCK_ADJUSTMENT: 'Ajuste de estoque',
   ALLOCATE_TO_FAMILY: 'Separação para família',
   UPDATE_STATUS: 'Alteração de status',
   UPDATE_ATTENDANCE: 'Registro de presença',
   UPDATE_INSTAGRAM: 'Atualização do Instagram',
};

export const auditRoles: Record<string, string> = {
   ADMIN: 'Administrador',
   MANAGER: 'Gestor',
   VOLUNTEER: 'Voluntário',
};

export function formatAuditDate(value: string) {
   return new Intl.DateTimeFormat('pt-BR', {
      dateStyle: 'short',
      timeStyle: 'short',
   }).format(new Date(value));
}

export function auditActor(log: AuditLog) {
   return log.actor_name || 'Autor não identificado';
}
