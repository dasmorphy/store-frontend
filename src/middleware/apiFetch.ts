// Evento personalizado para sesión expirada
const SESSION_EXPIRED_EVENT = 'session-expired';

export async function apiFetch(url: string, options: RequestInit = {}): Promise<Response> {
  let token = null;

  if (typeof window !== "undefined") {
    const rawToken = localStorage.getItem("token");
    if (rawToken) {
      token = rawToken;
    }
  }

  const headers = {
    ...(options.headers || {}),
    ...(token ? { token: `${token}` } : {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Detectar 401
//   if (response.status === 401) {
//     if (typeof window !== "undefined") {
//       window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT));
//     }
//   }

  return response;
}