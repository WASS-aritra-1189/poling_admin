const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export interface AdminProfile {
  id: string;
  loginId: string;
  roles: string;
  status: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zipCode: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

function authHeaders(token: string) {
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };
}

async function handleResponse<T>(res: Response): Promise<T> {
  const json = await res.json();
  if (!res.ok) {
    const msg = json?.message ?? json?.error ?? 'Something went wrong.';
    throw new Error(Array.isArray(msg) ? msg[0] : msg);
  }
  return (json?.data?.data ?? json?.data ?? json) as T;
}

export async function fetchProfile(token: string): Promise<AdminProfile> {
  const res = await fetch(`${BASE_URL}/accounts/profile`, {
    headers: authHeaders(token),
  });
  return handleResponse<AdminProfile>(res);
}

export async function updateProfile(token: string, payload: UpdateProfilePayload): Promise<AdminProfile> {
  const res = await fetch(`${BASE_URL}/accounts/profile`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return handleResponse<AdminProfile>(res);
}

export async function changePassword(token: string, payload: ChangePasswordPayload): Promise<void> {
  const res = await fetch(`${BASE_URL}/accounts/profile/change-password`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  await handleResponse<unknown>(res);
}
