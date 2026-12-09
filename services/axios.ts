import axios, { AxiosError, AxiosInstance, AxiosResponse } from "axios";
import { clearStoredAuthToken } from "@/lib/authToken";
import { notifyCurrentUserUpdated, storeCurrentUser } from "@/lib/currentUser";

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/api";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
    "Cache-Control": "no-cache",
  },
});

/**
 * 🔐 Attach Bearer token to every request
 */
axiosInstance.interceptors.request.use((config) => {
  // Global loading overlay disabled: do not call loading.start()

  // Let the browser set multipart boundaries (manual Content-Type breaks file uploads).
  if (typeof FormData !== "undefined" && config.data instanceof FormData && config.headers) {
    const headers = config.headers as Record<string, unknown> & {
      delete?: (name: string) => void;
      setContentType?: (value?: unknown) => void;
    };
    if (typeof headers.setContentType === "function") {
      headers.setContentType(undefined);
    } else if (typeof headers.delete === "function") {
      headers.delete("Content-Type");
      headers.delete("content-type");
    } else {
      delete headers["Content-Type"];
      delete headers["content-type"];
    }
  }

  if (typeof window !== "undefined") {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      // cPanel/Apache may strip Authorization; X-Api-Token is restored in public/index.php
      config.headers["X-Api-Token"] = token;
    }
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Global loading overlay disabled: do not call loading.finish()
    return response;
  },
  (error: AxiosError) => {
      // Global loading overlay disabled: do not call loading.finish()

    if (error.code === "ERR_CANCELED" || error.name === "CanceledError") {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      // SSR-safe: window/localStorage do not exist on the server
      if (typeof window !== "undefined") {
        const headerVal: any = (error.config as any)?.headers?.["X-No-Auth-Redirect"] ?? (error.config as any)?.headers?.["x-no-auth-redirect"];
        const noRedirect = headerVal === true || headerVal === "true" || headerVal === 1 || headerVal === "1";
        const path = window.location?.pathname || "";
        const isPublicPage = path.startsWith("/public");

        // On public pages, a 401 can happen if an endpoint is protected.
        // Do not force-navigate to login (/) unless we're in the admin area.
        if (!noRedirect && !isPublicPage) {
            clearStoredAuthToken();
            storeCurrentUser(null);
            notifyCurrentUserUpdated();
          window.location.href = "/";
        }
      }
    }

    // Log helpful debug information for 5xx/4xx responses
    try {
      const cfg: any = error.config;
      const headerVal =
        cfg?.headers?.["X-Silent-Error"] ??
        cfg?.headers?.["x-silent-error"] ??
        cfg?.headers?.["X-No-Loading"] ??
        cfg?.headers?.["x-no-loading"];
      const silent =
        headerVal === true ||
        headerVal === "true" ||
        headerVal === 1 ||
        headerVal === "1" ||
        (typeof cfg?.url === "string" && cfg.url.includes("/cms-help/progress"));

      if (!silent && error.response?.status !== 429) {
        console.error("Axios error:", {
          url: error.config?.url,
          method: error.config?.method,
          status: error.response?.status,
          responseData: error.response?.data,
          headers: error.response?.headers,
          message: error.message,
        });
      }
    } catch (e) {
      console.error("Error logging axios error", e);
    }

    return Promise.reject(error);
  }
);

export { axiosInstance };
