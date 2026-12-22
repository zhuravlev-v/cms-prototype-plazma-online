/// <reference path="./env.d.ts" />
export const API_BASE_URL = import.meta.env.VITE_WEB_API_BASE_URL ?? '';

export class ApiError extends Error {
  readonly status: number;

  constructor(
    status: number,
    message = `API request failed with status ${status}`,
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export type CustomRequestInit = RequestInit & {
  skipAuthRedirect?: boolean;
};

export async function customFetch<T>(
  url: string,
  options: CustomRequestInit = {},
): Promise<T> {
  const { skipAuthRedirect, ...requestOptions } = options;
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...requestOptions,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...requestOptions.headers,
    },
  });

  if (!response.ok) {
    if (
      response.status === 401 &&
      !skipAuthRedirect &&
      typeof window !== 'undefined' &&
      window.location.pathname !== '/auth'
    ) {
      window.location.assign('/auth');
    }

    let message = `API request failed with status ${response.status}`;
    try {
      const payload = (await response.clone().json()) as {
        message?: string | string[];
      };
      if (payload.message) {
        message = Array.isArray(payload.message)
          ? payload.message.join(', ')
          : payload.message;
      }
    } catch {
      // Keep the status-based message when the response is not JSON.
    }

    throw new ApiError(response.status, message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers
    .get('content-type')
    ?.split(';', 1)[0]
    ?.trim()
    .toLowerCase();

  if (contentType === 'application/json' || contentType?.endsWith('+json')) {
    return response.json() as Promise<T>;
  }

  return response.blob() as Promise<T>;
}
