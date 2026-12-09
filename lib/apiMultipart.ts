import { readStoredAuthToken } from "@/lib/authToken";
import { getApiPublicOrigin } from "@/lib/storageAssets";

function apiRoot(): string {
  const origin = getApiPublicOrigin();
  if (!origin) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }
  return `${origin}/api`;
}

/** Browser-native multipart POST (avoids axios Content-Type / JSON transforms). */
export async function postMultipartAuth<T = unknown>(
  path: string,
  formData: FormData
): Promise<T> {
  const token = readStoredAuthToken();
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Cache-Control": "no-cache",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
    headers["X-Api-Token"] = token;
  }

  const response = await fetch(`${apiRoot()}${path.startsWith("/") ? path : `/${path}`}`, {
    method: "POST",
    headers,
    body: formData,
    credentials: "same-origin",
  });

  let payload: any = null;
  const text = await response.text();
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { message: text };
    }
  }

  if (!response.ok) {
    const error: any = new Error(payload?.message || `Request failed (${response.status})`);
    error.response = { status: response.status, data: payload };
    throw error;
  }

  return payload as T;
}