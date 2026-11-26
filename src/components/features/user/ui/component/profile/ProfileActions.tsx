import { Button } from "@/components/ui/button/Button";
import { useRouter } from "next/router";
import FollowButton from "@/components/ui/button/FollowButton";
import { useToggleFollow, useIsConnected } from "@/shared/hooks/user";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth";

type ProfileActionsProps = {
  isMe: boolean;
  userId: string;
};

export default function ProfileActions({ isMe, userId }: ProfileActionsProps) {
  const router = useRouter();

  const handleEditProfile = () => {
    router.push("/user/me/edit");
  };

  const { isConnected } = useIsConnected(userId);
  const { onToggleFollow } = useToggleFollow();
  const requireAuth = useRequireAuth();

  if (isMe) {
    return (
      <div className="flex gap-2 shrink-0">
        <Button
          variant="solid"
          tone="primary"
          size="md"
          onClick={handleEditProfile}
        >
          프로필 수정
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-2 shrink-0">
      <FollowButton
        isFollowing={isConnected}
        onFollow={() => requireAuth(() => onToggleFollow(userId))}
      />
    </div>
  );
}
