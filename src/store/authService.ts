const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export interface LoginPayload {
  loginId: string;
  password: string;
  role: string;
}

export interface AuthAccount {
  id: string;
  loginId: string;
  roles: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  account: AuthAccount;
  tokens: AuthTokens;
}

export async function loginWithPassword(payload: LoginPayload): Promise<LoginResponse> {
  const res = await fetch(`${BASE_URL}/auth/login-with-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    const message =
      data?.message ?? data?.error ?? "Invalid credentials.";
    throw new Error(Array.isArray(message) ? message[0] : message);
  }

  // Backend wraps response: { statusCode, message, data: { account, tokens } }
  return (data?.data ?? data) as LoginResponse;
}
