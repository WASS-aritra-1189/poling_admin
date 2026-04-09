const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export type AgentStatus = "ACTIVE" | "DEACTIVE" | "BLOCKED" | "DELETED" | "SUSPENDED";

export interface PollingAgent {
  id: string;
  loginId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: AgentStatus;
  pinValidated: boolean;
  registrationPin?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedAgents {
  data: PollingAgent[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateAgentPayload {
  loginId: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface UpdateAgentPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

function authHeaders(token: string) {
  return { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
}

async function handleResponse<T>(res: Response): Promise<T> {
  const json = await res.json();
  if (!res.ok) {
    const msg = json?.message ?? json?.error ?? "Something went wrong.";
    throw new Error(Array.isArray(msg) ? msg[0] : msg);
  }
  // Backend wraps: { success, data: <payload> }
  // For paginated list: { success, data: { data: [...], total, page, limit, totalPages } }
  return (json?.data ?? json) as T;
}

export async function fetchAgents(token: string, page = 1, limit = 10): Promise<PaginatedAgents> {
  const res = await fetch(`${BASE_URL}/polling-agents?page=${page}&limit=${limit}`, {
    headers: authHeaders(token),
  });
  return handleResponse<PaginatedAgents>(res);
}

export async function fetchAgent(token: string, id: string): Promise<PollingAgent> {
  const res = await fetch(`${BASE_URL}/polling-agents/${id}`, {
    headers: authHeaders(token),
  });
  return handleResponse<PollingAgent>(res);
}

export async function createAgent(token: string, payload: CreateAgentPayload): Promise<PollingAgent> {
  const res = await fetch(`${BASE_URL}/polling-agents`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return handleResponse<PollingAgent>(res);
}

export async function updateAgent(token: string, id: string, payload: UpdateAgentPayload): Promise<PollingAgent> {
  const res = await fetch(`${BASE_URL}/polling-agents/${id}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return handleResponse<PollingAgent>(res);
}

export async function updateAgentStatus(token: string, id: string, status: AgentStatus): Promise<PollingAgent> {
  const res = await fetch(`${BASE_URL}/polling-agents/${id}/status`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify({ status }),
  });
  return handleResponse<PollingAgent>(res);
}

export async function deleteAgent(token: string, id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/polling-agents/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleResponse<unknown>(res);
}

export async function changeAgentPassword(
  token: string,
  id: string,
  oldPassword: string,
  newPassword: string,
  confirmPassword: string,
): Promise<void> {
  const res = await fetch(`${BASE_URL}/polling-agents/${id}/change-password`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify({ oldPassword, newPassword, confirmPassword }),
  });
  await handleResponse<unknown>(res);
}
