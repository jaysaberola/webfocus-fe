import { accountService, User } from "@/services/accountService";
import { isAdminLikeUser } from "@/lib/adminPreviewAccess";
import { getUserPermissions } from "@/lib/userPermissions";
import { resolveStorageAssetUrl } from "@/lib/storageAssets";

export const CURRENT_USER_STORAGE_KEY = "cms4.currentUser.v1";
export const CURRENT_USER_UPDATED_EVENT = "cms4:user-updated";

export function readStoredCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function storeCurrentUser(user: User | null) {
  if (typeof window === "undefined") return;
  try {
    if (!user) window.localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    else window.localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // ignore storage errors
  }
}

export function notifyCurrentUserUpdated() {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(new CustomEvent(CURRENT_USER_UPDATED_EVENT));
  } catch {
    // ignore
  }
}

let inflight: Promise<User> | null = null;

async function refreshCurrentUser(opts?: { noCache?: boolean }): Promise<User> {
  if (!inflight) {
    const noCache = opts?.noCache === true;
    inflight = accountService
      .getCurrentUser({ noCache })
      .then((user) => {
        storeCurrentUser(user);
        notifyCurrentUserUpdated();
        return user;
      })
      .finally(() => {
        inflight = null;
      });
  }

  return inflight;
}

export function userPermissionsLoaded(user: User | null | undefined): boolean {
  if (!user) return false;
  if (isAdminLikeUser(user)) return true;
  return getUserPermissions(user).length > 0;
}

export async function getCurrentUserCached(opts?: { force?: boolean }): Promise<User> {
  const force = opts?.force === true;

  if (!force) {
    const stored = readStoredCurrentUser();
    if (stored) {
      if (!userPermissionsLoaded(stored)) {
        return refreshCurrentUser({ noCache: true });
      }
      void refreshCurrentUser();
      return stored;
    }
  }

  return refreshCurrentUser({ noCache: force });
}

export function subscribeCurrentUserUpdated(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const onUserUpdated = () => cb();
  const onStorage = (e: StorageEvent) => {
    if (e.key === CURRENT_USER_STORAGE_KEY) cb();
  };

  window.addEventListener(CURRENT_USER_UPDATED_EVENT, onUserUpdated as any);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(CURRENT_USER_UPDATED_EVENT, onUserUpdated as any);
    window.removeEventListener("storage", onStorage);
  };
}

export function resolveAvatarUrl(avatar?: string | null): string | undefined {
  return resolveStorageAssetUrl(avatar);
}

/** Prefer server-built `avatar_url` (correct APP_URL); fall back to stored path. */
function avatarCacheBust(url: string, version?: string | null): string {
  const key = (version ?? "").trim();
  if (!key) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${encodeURIComponent(key)}`;
}

export function resolveUserAvatarUrl(
  user?: (Partial<User> & { avatar_url?: string | null }) | null
): string | undefined {
  if (!user) return undefined;

  const version = user.avatar ?? null;
  const serverUrl = user.avatar_url?.trim();
  if (serverUrl) {
    if (/^https?:\/\//i.test(serverUrl)) {
      return avatarCacheBust(serverUrl, version);
    }
    const resolved = resolveStorageAssetUrl(serverUrl);
    return resolved ? avatarCacheBust(resolved, version) : undefined;
  }

  const resolved = resolveStorageAssetUrl(user.avatar);
  return resolved ? avatarCacheBust(resolved, version) : undefined;
}

export function initialsForUser(user: Partial<User> | null | undefined): string {
  const fname = (user?.fname || "").trim();
  const lname = (user?.lname || "").trim();
  const email = (user as any)?.email ? String((user as any).email) : "";

  const initials = fname && lname ? `${fname[0]}${lname[0]}` : fname?.[0] || lname?.[0] || email?.[0] || "U";
  return initials.toUpperCase();
}
