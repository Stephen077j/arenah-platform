import { DEMO_MODE, mockRequest } from '@/demo/mockApi';

function getToken(): string | null {
  return localStorage.getItem('arenah_token');
}

export function setToken(token: string): void {
  localStorage.setItem('arenah_token', token);
}

export function clearToken(): void {
  localStorage.removeItem('arenah_token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (DEMO_MODE) return mockRequest<T>(path, options);
  const baseUrl = import.meta.env.VITE_API_URL;
  if (!baseUrl) throw new Error('API non configurée');
  const token = getToken();
  const headers: Record<string, string> = { 'Content-Type': 'application/json', ...(options.headers as Record<string, string>) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${baseUrl}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  patch: <T>(path: string, body: unknown = {}) => request<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: <T>(path: string, body?: unknown) => request<T>(path, { method: 'DELETE', ...(body !== undefined ? { body: JSON.stringify(body) } : {}) }),
};
