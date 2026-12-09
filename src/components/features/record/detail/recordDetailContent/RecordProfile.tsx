import Avatar from "@/components/ui/avatar/Avatar";
import { JSX } from "react";
import { cn, fromNow } from "@/shared/utils";
import { RecordDetail } from "@/api/adapters/types/record";
import { RecordSummary } from "@/api/adapters/types/record-summary";
import { User } from "@/api/adapters/types/user";
import FollowButton from "@/components/ui/button/FollowButton";
import { useIsConnected } from "@/shared/hooks/user/useIsConnected";
import { useToggleFollow } from "@/shared/hooks/user";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth";
import { loggedInUserState } from "@/shared/stores";
import { useRecoilValue } from "recoil";

type RecordWithUser = (RecordDetail | RecordSummary) & { user: User };

export default function RecordProfile({
  record,
  className,
}: {
  record: RecordWithUser;
  className?: string;
}): JSX.Element {
  const loggedInUser = useRecoilValue(loggedInUserState);
  const isMe = loggedInUser?.id === record.user.id;
  const { isConnected } = useIsConnected(isMe ? undefined : record.user.id);
  const { onToggleFollow } = useToggleFollow();
  const requireAuth = useRequireAuth();

  return (
    <div
      className={cn(
        `flex flex-row items-center px-3 py-2 justify-between`,
        className,
      )}
    >
      <div className="flex flex-row gap-2 items-center">
        <Avatar clickable user={record.user || undefined} size="sm" />
        <div className={`flex flex-col`}>
          <p className={` font-bold max-w-35 truncate`}>
            {record.user?.name ?? "익명"}
          </p>
          {/* 작성일 */}
          <p className={`text-xs text-muted-foreground`}>
            {fromNow(record.createdAt)}
          </p>
        </div>
      </div>
      {!isMe && (
        <FollowButton
          size="sm"
          isFollowing={isConnected}
          onFollow={() => requireAuth(() => onToggleFollow(record.user.id))}
        />
      )}
    </div>
  );
}
