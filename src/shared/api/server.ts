import "server-only";

import { serverEnv } from "../lib/server-env";

interface ApiOptions extends RequestInit {
  // Add project-specific options here if needed.
}

export async function apiServer<T>(
  path: string,
  options?: ApiOptions,
): Promise<T> {
  const response = await fetch(`${serverEnv.API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options?.headers,
    },
    cache: options?.cache ?? "no-store",
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
