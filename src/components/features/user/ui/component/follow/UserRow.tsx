import Avatar from "@/components/ui/avatar/Avatar";
import type { User } from "@/api/adapters/types/user";
import FollowButton from "@/components/ui/button/FollowButton";
import { useToggleFollow, useIsConnected } from "@/shared/hooks/user";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth";

interface UserRowProps {
  user: User;
  isMe: boolean;
}

export default function UserRow({ user, isMe }: UserRowProps) {
  const { isConnected } = useIsConnected(user.id);
  const { onToggleFollow } = useToggleFollow();
  const requireAuth = useRequireAuth();

  return (
    <div className="flex items-center gap-3 p-2 border-b border-border">
      <Avatar user={user} size="sm" clickable />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-foreground truncate">
          {user.name}
        </p>
      </div>
      {!isMe && (
        <FollowButton
          size="sm"
          isFollowing={isConnected}
          onFollow={() => requireAuth(() => onToggleFollow(user.id))}
        />
      )}
    </div>
  );
}
