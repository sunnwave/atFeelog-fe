import { useRouter } from "next/router";
import FollowButton from "@/components/ui/button/FollowButton";
import { useToggleFollow, useIsConnected } from "@/shared/hooks/user";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth";
import { cn } from "@/shared/utils";
import { ActionMenu } from "@/components/commons/actionMenu";
import { Menu } from "lucide-react";
import { useConfirmPreset } from "@/shared/hooks/ui/useConfirmPreset";
import useLogoutUser from "@/shared/hooks/auth/useLogoutUser";

type ProfileActionsProps = {
  isMe: boolean;
  userId: string;
  className?: string;
};

export default function ProfileActions({
  isMe,
  userId,
  className,
}: ProfileActionsProps) {
  const router = useRouter();

  const { openConfirmPreset } = useConfirmPreset();
  const { isConnected } = useIsConnected(userId);
  const { onToggleFollow } = useToggleFollow();
  const { onLogoutUser } = useLogoutUser();

  const requireAuth = useRequireAuth();

  const handleLogout = () => {
    openConfirmPreset("logout", {
      onConfirm: () => onLogoutUser(),
    });
  };
  if (isMe) {
    return (
      <div className={cn(`flex gap-2 shrink-0`, className)}>
        <ActionMenu
          label="프로필 메뉴"
          items={[
            {
              label: "프로필 수정",
              onSelect: () => router.push("/user/me/edit"),
            },
            {
              label: "비밀번호 변경",
              onSelect: () => router.push("/user/me/password"),
            },
            {
              label: "로그아웃",
              onSelect: handleLogout,
              tone: "destructive",
            },
          ]}
          icon={<Menu aria-hidden={true} />}
          size="sm"
        />
      </div>
    );
  }

  return (
    <div className={cn(`flex gap-2 shrink-0`, className)}>
      <FollowButton
        isFollowing={isConnected}
        onFollow={() => requireAuth(() => onToggleFollow(userId))}
        size="sm"
        className="md:h-9 md:px-4 md:text-sm/5"
      />
    </div>
  );
}
