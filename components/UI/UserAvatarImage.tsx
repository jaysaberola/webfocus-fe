import { useEffect, useMemo, useState } from "react";
import { initialsForUser, resolveUserAvatarUrl } from "@/lib/currentUser";
import type { User } from "@/services/accountService";

type Props = {
  user: Partial<User> | null | undefined;
  alt?: string;
  className?: string;
  initialsClassName?: string;
};

export default function UserAvatarImage({
  user,
  alt = "",
  className,
  initialsClassName,
}: Props) {
  const avatarUrl = useMemo(() => resolveUserAvatarUrl(user), [user?.avatar, user?.avatar_url]);
  const initials = useMemo(() => initialsForUser(user), [user]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [avatarUrl]);

  if (avatarUrl && !failed) {
    return (
      <img
        src={avatarUrl}
        alt={alt}
        className={className}
        onError={() => setFailed(true)}
      />
    );
  }

  return <span className={initialsClassName}>{initials}</span>;
}