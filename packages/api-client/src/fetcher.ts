/// <reference path="./env.d.ts" />
export const API_BASE_URL = import.meta.env.VITE_WEB_API_BASE_URL ?? '';

export async function customFetch<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    if (response.status === 401 && typeof window !== 'undefined') {
      window.location.assign('/auth');
    }
    throw new Error(`API request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers
    .get('content-type')
    ?.split(';', 1)[0]
    .trim()
    .toLowerCase();

  if (contentType === 'application/json' || contentType?.endsWith('+json')) {
    return response.json() as Promise<T>;
  }

  return response.blob() as Promise<T>;
}
